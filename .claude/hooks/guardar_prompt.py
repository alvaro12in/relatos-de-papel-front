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
    if not prompt:
        return

    raiz = os.environ.get("CLAUDE_PROJECT_DIR") or datos.get("cwd") or os.getcwd()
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
