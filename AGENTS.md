# Threadbase Agent Instructions

Before coding:

1. Read `.ai/rules.md`
2. Read `.ai/generated/index.md`
3. If `.ai/generated/index.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_index.md`
4. Read `.ai/generated/context.md` when the task needs broader project state, active constraints, or recent cross-cutting changes
5. If `.ai/generated/context.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_context.md`
6. Use `.ai/generated/index.md` to open only the relevant files in `.ai/memory/*` or the codebase, instead of loading everything

After coding:

1. Update relevant memory files in `.ai/memory/*`
2. Regenerate `.ai/generated/index.md` if it is missing, empty, or outdated
3. Regenerate `.ai/generated/context.md` if it is missing, empty, or outdated

Never store secrets in Threadbase files.
