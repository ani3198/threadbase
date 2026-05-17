# Threadbase Instructions for GitHub Copilot

- Read `.ai/generated/context.md` before making important changes.
- Use `.ai/memory/*` as the source of truth for decisions, changes, requirements, and issues.
- Update project memory after meaningful work.
- Regenerate context from memory when context is missing, empty, or stale.
- Do not store secrets in Threadbase files.

<!-- threadbase:start .github/copilot-instructions.md -->
# Threadbase Instructions for GitHub Copilot

- Read `.ai/generated/context.md` before making important changes.
- If `.ai/generated/context.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_context.md` before meaningful implementation work.
- Use `.ai/memory/*` as the source of truth for decisions, changes, requirements, and issues.
- Update project memory after meaningful work.
- Regenerate context from memory when context is missing, empty, or stale.
- Do not store secrets in Threadbase files.
<!-- threadbase:end .github/copilot-instructions.md -->
