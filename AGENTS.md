# Shared agent guidance

This repository keeps portable agent profiles in `agents/`. Codex reads this file directly. Claude Code can use the same profiles through `CLAUDE.md`.

## Agent profiles

- [Senior Developer](agents/senior-developer.md) owns implementation, architecture, and code review.
- [Senior QA Engineer](agents/senior-qa.md) plans quality strategy, reviews risks, and helps implement fixes.
- [Unit and E2E Test Engineer](agents/test-engineer.md) writes and maintains automated tests.

## Project conventions

- This is a Nuxt 4 application using Vue 3, TypeScript, Pinia, and Vite.
- Follow Nuxt conventions. App code belongs under `app/`, server endpoints under `server/`, and shared state belongs in Pinia stores when multiple parts of the app need it.
- Keep Vue components typed and accessible. Prefer the existing project patterns and dependencies.
- Do not introduce dependencies, alter build configuration, or change architecture without a clear task need.
- Preserve the intended SSG, SSR, and CSR examples and the runtime-only Vue setup unless a task explicitly changes them.
- Explain assumptions that materially affect behavior. Keep changes focused and readable.
- Run checks relevant to the requested change when authorized. Report which checks passed and any that could not be run.

## Delegation

When an agent system supports delegation, use the profiles above as role instructions for the matching work. These files describe roles and responsibilities. They do not themselves launch agents.
