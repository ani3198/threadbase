---
trigger: always_on
description: Threadbase project memory workflow
---

# Threadbase Rule

- Read `.ai/generated/context.md` before making meaningful code changes.
- If `.ai/generated/context.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_context.md` before meaningful implementation work.
- Treat `.ai/memory/*` as the source of truth for decisions, changes, requirements, and issues.
- Update Threadbase memory after important implementation work.
- Regenerate `.ai/generated/context.md` when it is missing, empty, or stale.
- Never store secrets in Threadbase files.
