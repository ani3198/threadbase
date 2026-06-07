# Threadbase Instructions for Gemini CLI

- Read `.ai/rules.md` and `.ai/generated/index.md` before making meaningful code changes.
- If `.ai/generated/index.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_index.md` before meaningful implementation work.
- Read `.ai/generated/context.md` when the task needs broader project state, active constraints, or recent cross-cutting changes.
- If `.ai/generated/context.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_context.md` before meaningful implementation work.
- Keep generated files compact and use `.ai/memory/*` selectively on demand.
- Treat `.ai/memory/*` as the authoritative project memory.
- Record meaningful changes, decisions, requirements, and issues in small markdown files.
- Regenerate `.ai/generated/index.md` and `.ai/generated/context.md` if they are missing, empty, or outdated.
- Never store secrets, tokens, API keys, or credentials in Threadbase files.
