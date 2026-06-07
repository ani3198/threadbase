---
trigger: always_on
description: Threadbase project memory workflow
---

# Threadbase Rule

- Read `.ai/generated/index.md` before making meaningful code changes.
- If `.ai/generated/index.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_index.md` before meaningful implementation work.
- Read `.ai/generated/context.md` when the task needs broader project state, active constraints, or recent cross-cutting changes.
- If `.ai/generated/context.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_context.md` before meaningful implementation work.
- Keep generated files compact and only drill into relevant memory files on demand.
- Treat `.ai/memory/*` as the source of truth for decisions, changes, requirements, and issues.
- Update Threadbase memory after important implementation work.
- Regenerate `.ai/generated/index.md` and `.ai/generated/context.md` when they are missing, empty, or stale.
- Never store secrets in Threadbase files.
