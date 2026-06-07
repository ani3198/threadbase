# Threadbase Instructions for GitHub Copilot

- Read `.ai/generated/index.md` before making important changes.
- If `.ai/generated/index.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_index.md` before meaningful implementation work.
- Read `.ai/generated/context.md` when the task needs broader project state, active constraints, or recent cross-cutting changes.
- If `.ai/generated/context.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_context.md` before meaningful implementation work.
- Keep generated files compact and only open relevant files under `.ai/memory/*` when deeper detail is needed.
- Use `.ai/memory/*` as the source of truth for decisions, changes, requirements, and issues.
- Update project memory after meaningful work.
- Regenerate index/context from memory when either file is missing, empty, or stale.
- Do not store secrets in Threadbase files.
