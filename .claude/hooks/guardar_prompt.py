"""Hook UserPromptSubmit: guarda cada prompt enviado a Claude Code en docs/prompts-ia.md.

Claude Code ejecuta este script cada vez que alguien del grupo envía un prompt en este
proyecto. Recibe por stdin un JSON con, entre otros, "prompt" y "session_id".
Sirve para el criterio 6 de la A1 (uso de IA): mostrar prompts en la videomemoria.
"""
import datetime
import json
import os
import re
import subprocess
import sys

CABECERA = """# Prompts enviados a la IA (Claude Code)

Registro automático: un hook de Claude Code (`.claude/hooks/guardar_prompt.py`) añade aquí
cada prompt en cuanto se envía. El resultado y su valoración (✅ / 🟡 / ❌) se anotan en
[`uso-ia.md`](uso-ia.md).
"""

# Avisos automáticos que la app de Claude mete en la conversación como si fueran un
# mensaje del usuario (p. ej. "terminó un comando en segundo plano"). No son prompts.
AVISOS_INTERNOS = ("<task-notification", "<side-sessions-event", "<ci-monitor-event")


def autor(raiz):
    try:
        salida = subprocess.run(
            ["git", "-C", raiz, "config", "user.name"],
            capture_output=True, text=True, timeout=5,
        )
        return salida.stdout.strip() or "desconocido"
    except Exception:
        return "desconocido"


def main():
    datos = json.load(sys.stdin)
    prompt = (datos.get("prompt") or "").strip()
    if not prompt or prompt.startswith(AVISOS_INTERNOS):
        return

    raiz = os.environ.get("CLAUDE_PROJECT_DIR") or datos.get("cwd") or os.getcwd()

    # Sesiones que no se registran (p. ej. un fork de pruebas). Un id o prefijo de id
    # por línea; las líneas con # son comentarios. El archivo es *.local → no se sube a git.
    sesion_id = datos.get("session_id") or ""
    excluidas = os.path.join(raiz, ".claude", "hooks", "sesiones-sin-registro.local")
    if sesion_id and os.path.exists(excluidas):
        with open(excluidas, encoding="utf-8") as f:
            prefijos = [l.split("#")[0].strip() for l in f]
        if any(p and sesion_id.startswith(p) for p in prefijos):
            return

    ruta = os.path.join(raiz, "docs", "prompts-ia.md")
    os.makedirs(os.path.dirname(ruta), exist_ok=True)

    existente = ""
    if os.path.exists(ruta):
        with open(ruta, encoding="utf-8") as f:
            existente = f.read()
    # Máximo + 1 (no "cuántos hay + 1"): si se borran prompts, los números no se repiten
    # y las referencias de uso-ia.md ("Prompt 7") siguen apuntando al mismo prompt.
    usados = [int(n) for n in re.findall(r"^## Prompt (\d+)", existente, flags=re.M)]
    numero = max(usados, default=0) + 1

    # La valla del bloque de código debe ser más larga que cualquier racha de ` del prompt.
    racha = max((len(m) for m in re.findall(r"`+", prompt)), default=0)
    valla = "`" * max(3, racha + 1)

    fecha = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    sesion = (datos.get("session_id") or "")[:8]

    entrada = (
        f"\n## Prompt {numero}\n"
        f"- **Fecha:** {fecha}\n"
        f"- **Quién:** {autor(raiz)}\n"
        f"- **Sesión:** `{sesion}`\n\n"
        f"{valla}text\n{prompt}\n{valla}\n"
    )

    with open(ruta, "a", encoding="utf-8") as f:
        if not existente:
            f.write(CABECERA)
        f.write(entrada)


if __name__ == "__main__":
    main()
