"""Hook Stop: guarda la respuesta de Claude debajo de su prompt en docs/prompts-ia.md.

Claude Code ejecuta este script cada vez que Claude termina de responder. Recibe por stdin
un JSON con "session_id" y "transcript_path" (la conversación en JSONL). El script:
  1. busca en la transcripción el último prompt del usuario y los textos que Claude
     escribió después (sin herramientas ni razonamiento interno);
  2. localiza ese prompt en docs/prompts-ia.md (misma sesión y mismo texto);
  3. añade la respuesta debajo, en un bloque plegable <details>. Si ya había una, la cambia.
Si el prompt no está en el registro (sesión excluida o prompt borrado con "este no lo
incluyas"), no hace nada.

Uso manual para rellenar respuestas de prompts antiguos:
    python3 -I .claude/hooks/guardar_respuesta.py --rellenar ~/.claude/projects/<proyecto>/*.jsonl
Sirve para el criterio 6 de la A1: mostrar prompts **y resultados** en la videomemoria.
"""
import json
import os
import re
import sys

INICIO = "<!-- respuesta:inicio -->"
FIN = "<!-- respuesta:fin -->"
CABECERA_PROMPT = re.compile(r"^## Prompt (\d+)[ \t]*$", re.M)
NO_SON_PROMPTS = ("<local-command", "<command-", "This session is being continued",
                  "<task-notification", "<side-sessions-event", "<ci-monitor-event")


def normalizar(texto):
    return " ".join(texto.split())


def texto_de(contenido):
    """Texto de un mensaje: str, o lista de bloques de los que solo cuentan los 'text'."""
    if isinstance(contenido, str):
        return contenido
    if isinstance(contenido, list):
        if any(b.get("type") == "tool_result" for b in contenido if isinstance(b, dict)):
            return None  # es la salida de una herramienta, no un prompt
        return "\n\n".join(b.get("text", "") for b in contenido
                           if isinstance(b, dict) and b.get("type") == "text")
    return None


def turnos(ruta_transcripcion):
    """Lista de turnos [{sesion, prompt, respuesta}] en el orden de la transcripción."""
    lista, actual, vistos = [], None, set()
    with open(ruta_transcripcion, encoding="utf-8") as f:
        for linea in f:
            try:
                fila = json.loads(linea)
            except ValueError:
                continue
            if fila.get("isSidechain"):  # mensajes de subagentes
                continue
            mensaje = fila.get("message") or {}
            if fila.get("type") == "user" and not fila.get("isMeta") \
                    and not fila.get("isCompactSummary"):
                texto = texto_de(mensaje.get("content"))
                if texto and texto.strip() and not texto.lstrip().startswith(NO_SON_PROMPTS):
                    actual = {"sesion": fila.get("sessionId") or "", "prompt": texto, "respuesta": []}
                    lista.append(actual)
            elif fila.get("type") == "assistant" and actual is not None:
                for bloque in mensaje.get("content") or []:
                    if isinstance(bloque, dict) and bloque.get("type") == "text" \
                            and bloque.get("text", "").strip():
                        clave = (mensaje.get("id"), bloque["text"])
                        if clave not in vistos:
                            vistos.add(clave)
                            actual["respuesta"].append(bloque["text"].strip())
    return lista


def secciones(documento):
    """[(inicio, fin, sesion, texto_prompt)] de cada '## Prompt N' del registro."""
    cabeceras = list(CABECERA_PROMPT.finditer(documento))
    resultado = []
    for i, m in enumerate(cabeceras):
        fin = cabeceras[i + 1].start() if i + 1 < len(cabeceras) else len(documento)
        cuerpo = documento[m.start():fin]
        sesion = re.search(r"^- \*\*Sesión:\*\* `([^`]*)`", cuerpo, re.M)
        bloque = re.search(r"^(`{3,})text\n(.*?)\n\1[ \t]*$", cuerpo, re.M | re.S)
        resultado.append((m.start(), fin, sesion.group(1) if sesion else "",
                          bloque.group(2) if bloque else ""))
    return resultado


def coincide(prompt, guardado):
    a, b = normalizar(prompt), normalizar(guardado)
    if not a or not b:
        return False
    if a == b:
        return True
    # Toleramos texto añadido delante (p. ej. avisos del sistema), solo si es largo.
    corto, largo = sorted((a, b), key=len)
    return len(corto) >= 20 and largo.endswith(corto)


def bajar_titulos(texto):
    """Baja dos niveles los títulos de la respuesta (fuera de bloques de código) para que
    un '## ...' de la respuesta no compita con los '## Prompt N' del registro."""
    salida, valla = [], None
    for linea in texto.split("\n"):
        m = re.match(r"^\s*(`{3,}|~{3,})", linea)
        if m:
            if valla is None:
                valla = m.group(1)
            elif m.group(1)[0] == valla[0] and len(m.group(1)) >= len(valla):
                valla = None
        elif valla is None and re.match(r"^#{1,6} ", linea):
            almohadillas = len(linea) - len(linea.lstrip("#"))
            linea = "#" * min(6, almohadillas + 2) + linea[almohadillas:]
        salida.append(linea)
    return "\n".join(salida)


def con_respuesta(documento, inicio, fin, respuesta):
    """Devuelve el documento con la respuesta puesta (o cambiada) en la sección [inicio, fin)."""
    seccion = documento[inicio:fin]
    i, j = seccion.find(INICIO), seccion.find(FIN)
    if i != -1 and j != -1:
        seccion = seccion[:i].rstrip("\n") + "\n" + seccion[j + len(FIN):].lstrip("\n")
    bloque = (f"\n{INICIO}\n<details>\n<summary>Respuesta de Claude</summary>\n\n"
              f"{bajar_titulos(respuesta)}\n\n</details>\n{FIN}\n")
    seccion = seccion.rstrip("\n") + "\n" + bloque
    if fin < len(documento):
        seccion += "\n"
    return documento[:inicio] + seccion + documento[fin:]


def ya_tiene_respuesta(documento, inicio, fin):
    return INICIO in documento[inicio:fin]


def sesion_excluida(raiz, sesion_id):
    ruta = os.path.join(raiz, ".claude", "hooks", "sesiones-sin-registro.local")
    if not sesion_id or not os.path.exists(ruta):
        return False
    with open(ruta, encoding="utf-8") as f:
        prefijos = [l.split("#")[0].strip() for l in f]
    return any(p and sesion_id.startswith(p) for p in prefijos)


def leer(ruta):
    with open(ruta, encoding="utf-8") as f:
        return f.read()


def escribir(ruta, texto):
    with open(ruta, "w", encoding="utf-8") as f:
        f.write(texto)


def modo_hook(raiz):
    datos = json.load(sys.stdin)
    sesion_id = datos.get("session_id") or ""
    transcripcion = datos.get("transcript_path") or ""
    registro = os.path.join(raiz, "docs", "prompts-ia.md")
    if sesion_excluida(raiz, sesion_id) or not os.path.exists(transcripcion) \
            or not os.path.exists(registro):
        return
    lista = [t for t in turnos(transcripcion) if t["sesion"] == sesion_id] \
        or turnos(transcripcion)
    if not lista or not lista[-1]["respuesta"]:
        return
    ultimo = lista[-1]
    documento = leer(registro)
    # Del final hacia atrás: el prompt más reciente de esta sesión con el mismo texto.
    for inicio, fin, sesion, texto in reversed(secciones(documento)):
        if sesion == sesion_id[:8] and coincide(ultimo["prompt"], texto):
            escribir(registro, con_respuesta(documento, inicio, fin,
                                             "\n\n".join(ultimo["respuesta"])))
            return


def modo_rellenar(raiz, transcripciones):
    """Pone respuesta a los prompts del registro que aún no la tienen. No cambia las que hay."""
    registro = os.path.join(raiz, "docs", "prompts-ia.md")
    todos = []
    for ruta in transcripciones:
        todos.extend(turnos(ruta))
    usados, rellenados = set(), []
    documento = leer(registro)
    numero = 0
    while True:
        pendientes = [s for s in secciones(documento)
                      if not ya_tiene_respuesta(documento, s[0], s[1])]
        pendientes = [s for s in pendientes
                      if int(CABECERA_PROMPT.match(documento, s[0]).group(1)) > numero]
        if not pendientes:
            break
        inicio, fin, sesion, texto = pendientes[0]
        numero = int(CABECERA_PROMPT.match(documento, inicio).group(1))
        for k, turno in enumerate(todos):
            mismo = sesion == "retroactivo" or turno["sesion"][:8] == sesion
            if k not in usados and mismo and turno["respuesta"] and coincide(turno["prompt"], texto):
                usados.add(k)
                documento = con_respuesta(documento, inicio, fin, "\n\n".join(turno["respuesta"]))
                rellenados.append(numero)
                break
    escribir(registro, documento)
    print("Prompts con respuesta añadida:", ", ".join(map(str, rellenados)) or "ninguno")


def main():
    raiz = os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd()
    if len(sys.argv) > 1 and sys.argv[1] == "--rellenar":
        modo_rellenar(raiz, sys.argv[2:])
    else:
        modo_hook(raiz)


if __name__ == "__main__":
    main()
