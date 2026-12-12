# Registro de uso de IA

Prompts literales en [`prompts-ia.md`](prompts-ia.md) (se guardan solos). Aquí va la valoración de cada uno que generó o cambió algo en el proyecto.

| # | Fecha | Quién | Herramienta | Para qué | Prompt (resumen fiel) | Resultado | Correcciones necesarias | Líneas | Tiempo ahorrado (estimado) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-12 | Pedro | Claude Code | Contexto de la asignatura | Prompts 1-2: leer las clases de Full Stack y el enunciado de la A1 | 🟡 parcial | Con el prompt 1 buscó en Wispr Flow, Drive y Notion y no encontró nada; hizo falta darle la ruta del vault de Obsidian (prompt 2). Con ella resumió bien el enunciado y las clases | 0 | 1 h (leer y resumir 5 notas + enunciado) |
| 2 | 2026-12-12 | Pedro | Claude Code | Acordar qué hace la IA y qué no | Prompts 3-4: qué permite el profe; elegir "modo mixto" | ✅ correcta | Ninguna | 14 (`CLAUDE.md`) | 15 min |
| 3 | 2026-12-12 | Pedro | Claude Code | Guardar automáticamente cada prompt para la videomemoria | Prompt 5: ir guardando cada prompt | ✅ correcta | Ninguna. Comprobado: el hook guardó en vivo el Prompt 6 | 86 (`.claude/settings.json` + `.claude/hooks/guardar_prompt.py`) + este registro | 30 min |
| 4 | 2026-12-12 | Pedro | Claude Code | Carpeta de decisiones (ADR) para consultarlas | Prompt 6: carpeta de docs con nuestros ADR y decisiones | ✅ correcta | La propia IA detectó y corrigió que `CLAUDE.md` decía React Router v7 y que existía `vercel.json`: el proyecto usa `react-router` 8.5.4 y `vercel.json` no existe | 186 (`docs/adr/`, `docs/README.md`, `CLAUDE.md`) | 1 h |
