# Threadbase Rules

Read `.ai/generated/index.md` before making meaningful code changes.

## Expectations

- Treat `.ai/memory/*` as the source of truth.
- Treat `.ai/generated/index.md` as the default routing layer for where to look next.
- Read `.ai/generated/context.md` when the task needs broader project state, active constraints, or recent cross-cutting changes.
- Open individual memory files only when they are relevant to the active task.
- Update memory after important implementation changes, decisions, or newly discovered issues.
- Regenerate `.ai/generated/index.md` if it is missing, empty, or outdated.
- Regenerate `.ai/generated/context.md` if it is missing, empty, or outdated.
- If `.ai/generated/index.md` is missing or empty during the first session, generate it from scratch before meaningful implementation work.
- If `.ai/generated/context.md` is missing or empty during the first session, generate it from scratch before meaningful implementation work.
- Never store secrets, tokens, API keys, or credentials in Threadbase files.

## Safety

- Keep memory entries small, focused, and append-only.
- Prefer one markdown file per decision, change, requirement, or issue.
- Keep generated files compact. They should point to detail, not duplicate all of it.
- If `.ai/generated/context.md` starts getting long, compress it instead of appending more detail.
- Do not manually maintain `.ai/generated/index.md` or `.ai/generated/context.md`; regenerate them from memory.
