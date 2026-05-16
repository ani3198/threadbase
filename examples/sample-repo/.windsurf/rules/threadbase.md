---
trigger: always_on
description: Threadbase project memory workflow
---

# Threadbase Rule

- Read `.ai/generated/context.md` before making meaningful code changes.
- Treat `.ai/memory/*` as the source of truth for decisions, changes, requirements, and issues.
- Update Threadbase memory after important implementation work.
- Regenerate `.ai/generated/context.md` when it is missing, empty, or stale.
- Never store secrets in Threadbase files.
