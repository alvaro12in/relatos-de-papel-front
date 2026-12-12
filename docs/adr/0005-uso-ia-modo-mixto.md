# ADR-0005: Uso de la IA en "modo mixto" con registro automático de prompts

- **Estado:** Aceptado
- **Fecha:** 2026-12-12
- **Decidido por:** Pedro (Grupo 16)
- **Relacionado con:** criterio 6 (uso de IA) y criterio 8 (videomemoria) · Clases 01, 03 y 04

## Contexto
- El enunciado hace **obligatoria** la IA para el CSS y los datos de prueba, y pide mostrar en el vídeo prompts y resultados, el % de respuestas correctas o incorrectas, las líneas generadas y el tiempo ahorrado.
- En clase: usar IA en las actividades no se penaliza, pero conviene usarla en modo "valida, sugiere, explícame", no en modo "hazme". El examen es sin IA, leyendo código, e incluye preguntas sobre la propia actividad.
- Quedan 6 días para la entrega (18 de diciembre).

## Decisión
**Reparto (modo mixto)**:
- Claude Code genera directamente los **datos de prueba**, el **CSS** y la **configuración**.
- La **lógica de React** (contextos, `PrivateRoute`, custom hooks, router, vistas, checkout) la escribe Claude **en piezas pequeñas**: explica antes, resume después y deja una pregunta tipo examen. No pasa a la siguiente pieza sin que la anterior se haya revisado.

**Registro**:
- Cada prompt se guarda **automáticamente** en `docs/prompts-ia.md` mediante un hook `UserPromptSubmit` (`.claude/settings.json` → `.claude/hooks/guardar_prompt.py`), y la **respuesta** de Claude se añade debajo con un hook `Stop` (`.claude/hooks/guardar_respuesta.py`), porque en el vídeo hay que mostrar «prompts y resultados».
- La valoración (✅ / 🟡 / ❌), las correcciones, las líneas y el tiempo ahorrado se anotan en `docs/uso-ia.md`.
- **Sin atribución automática en git**: commits y PR no llevan `Co-Authored-By: Claude` ni "Generated with Claude Code" (`attribution` en `.claude/settings.json`). Los PR los abre Pedro. La trazabilidad del uso de IA vive en `docs/`, no en el historial.

## Alternativas consideradas
- **Que lo escriba todo Pedro y la IA solo revise**: más aprendizaje, pero arriesgado con 6 días.
- **Que la IA lo haga todo**: rápido, pero según el profesor "se nota" en el examen.
- **Copiar los prompts a mano**: se olvida; el hook no.

## Consecuencias
- El hook está en `.claude/settings.json`, que va al repositorio: los prompts de Alvaro y Xosed también quedan registrados (con su `git user.name`) si usan Claude Code en este proyecto.
- Las métricas del vídeo salen de `docs/uso-ia.md`, no de estimaciones de memoria.
- `docs/prompts-ia.md` puede contener cosas que se escriban por error en un prompt: revisarlo antes de entregar.
