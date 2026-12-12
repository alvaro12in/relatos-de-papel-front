# Prompts enviados a la IA (Claude Code)

Registro automático: un hook de Claude Code (`.claude/hooks/guardar_prompt.py`) añade aquí
cada prompt en cuanto se envía. El resultado y su valoración (✅ / 🟡 / ❌) se anotan en
[`uso-ia.md`](uso-ia.md).

> Los prompts 1 a 5 se añadieron a mano después, porque se enviaron antes de que existiera el hook.

## Prompt 1
- **Fecha:** 2026-12-12 (retroactivo)
- **Quién:** pbooox
- **Sesión:** `retroactivo`

```text
necesito que puedas leer mi convesacion de clases de fullstack de la maestria para que tengas contexto de lo que debemos hacer
```

## Prompt 2
- **Fecha:** 2026-12-12 (retroactivo)
- **Quién:** pbooox
- **Sesión:** `retroactivo`

```text
@"/home/pboox/iCloud/Obsidian/Maestriaa/"
esta es mi carpeta de maestria puedes leer mis clases de full stack y la actividad 1
```

## Prompt 3
- **Fecha:** 2026-12-12 (retroactivo)
- **Quién:** pbooox
- **Sesión:** `retroactivo`

```text
lo que necesito es que puedas tener contexto de lo que puedes y no puedes hacer. ya que en teoria no me puedes yaudar a escribir el codigo no?
```

## Prompt 4
- **Fecha:** 2026-12-12 (retroactivo)
- **Quién:** pbooox
- **Sesión:** `retroactivo`

```text
Modo mixto
```

## Prompt 5
- **Fecha:** 2026-12-12 (retroactivo)
- **Quién:** pbooox
- **Sesión:** `retroactivo`

```text
tambien necesito que vayas guardando cada prompt que hagamos para que podamos agregarlo a la tarea
```

## Prompt 6
- **Fecha:** 2026-12-12 13:22
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
agrega una carpeta de docs para que podamos recurir a la informacion que tiene nuestros adr y desiciones
```

## Prompt 7
- **Fecha:** 2026-12-12 13:33
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
Commit the working tree changes with a sensible message.
```

## Prompt 8
- **Fecha:** 2026-12-12 13:40
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
estas guardando cada prompt no?
```

## Prompt 9
- **Fecha:** 2026-12-12 13:41
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
luego vamos a quitar los prompts que no nos sirven
```

## Prompt 10
- **Fecha:** 2026-12-12 13:42
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
Sí, corrígelo
```

## Prompt 11
- **Fecha:** 2026-12-12 13:43
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
Commit the working tree changes with a sensible message.
```

## Prompt 12
- **Fecha:** 2026-12-12 13:44
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
<create-pr-command>
## Overview

Create a pull request for the changes in this session, ready for review (not a draft).

## Steps

1. Check for uncommitted changes. If any exist, stage and commit them with a message that describes what changed and why.
2. Push the branch to the remote.
3. Open the PR with `gh pr create`. Do not pass `--draft`: the user chose “Create PR”, not “Create draft PR”, for this request, and that explicit choice overrides any saved memory, standing instruction, or earlier plan to open it as a draft. When the target below names a base branch and that branch exists on origin (`git ls-remote --heads origin <base>`), pass it with `--base`; otherwise leave `--base` off and let gh infer it. Write a title that summarizes the change and a body that covers what changed, why, and anything a reviewer should know. If the repo has a PR template, follow it.
4. Report the PR URL when done. Wrap the URL in a `<pr-created>` tag on its own line so the UI can render a live status card, like this: `<pr-created>https://github.com/owner/repo/pull/123</pr-created>`

If an open PR already exists for this branch, push any new commits and report the existing URL wrapped in the same `<pr-created>` tag instead of creating a duplicate, and leave that PR's draft or ready state as it is.

## Target

Repository: pbooox/relatos-de-papel-front
Branch: chore/docs-ia-adr
Base branch: main
Working directory: /home/pboox/WebstormProjects/relatos-de-papel-front
</create-pr-command>
```

## Prompt 13
- **Fecha:** 2026-12-12 13:45
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
necesito que agregues una condicion que no agregues el generado con claude. yo ire haciendo los pr
```

## Prompt 14
- **Fecha:** 2026-12-12 13:46
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
Sí, quítala
```

## Prompt 15
- **Fecha:** 2026-12-12 13:46
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
Commit the working tree changes with a sensible message.
```

## Prompt 16
- **Fecha:** 2026-12-12 13:47
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
Sí, súbela
```

## Prompt 17
- **Fecha:** 2026-12-12 13:52
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
dame la descripcion
```

## Prompt 18
- **Fecha:** 2026-12-12 14:00
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
puedes agregar la configuracion de vercel. esto en otra rama
```

## Prompt 19
- **Fecha:** 2026-12-12 14:01
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
Commit y push
```

## Prompt 20
- **Fecha:** 2026-12-12 14:14
- **Quién:** pbooox
- **Sesión:** `6c404cef`

```text
Sí, escríbelo
```
