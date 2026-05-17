# Threadbase Rules

Read `.ai/generated/context.md` before making meaningful code changes.

## Expectations

- Treat `.ai/memory/*` as the source of truth.
- Update memory after important implementation changes, decisions, or newly discovered issues.
- Regenerate `.ai/generated/context.md` if it is missing, empty, or outdated.
- Never store secrets, tokens, API keys, or credentials in Threadbase files.

## Safety

- Keep memory entries small, focused, and append-only.
- Prefer one markdown file per decision, change, requirement, or issue.
- Do not manually maintain `.ai/generated/context.md`; regenerate it from memory.

<!-- threadbase:start .ai/rules.md -->
# Threadbase Rules

Read `.ai/generated/context.md` before making meaningful code changes.

## Expectations

- Treat `.ai/memory/*` as the source of truth.
- Update memory after important implementation changes, decisions, or newly discovered issues.
- Regenerate `.ai/generated/context.md` if it is missing, empty, or outdated.
- If `.ai/generated/context.md` is missing or empty during the first session, generate it from scratch before meaningful implementation work.
- Never store secrets, tokens, API keys, or credentials in Threadbase files.

## Safety

- Keep memory entries small, focused, and append-only.
- Prefer one markdown file per decision, change, requirement, or issue.
- Do not manually maintain `.ai/generated/context.md`; regenerate it from memory.
<!-- threadbase:end .ai/rules.md -->
