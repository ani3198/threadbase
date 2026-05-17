# Threadbase Agent Instructions

Before coding:

1. Read `.ai/rules.md`
2. Read `.ai/generated/context.md`

After coding:

1. Update relevant memory files in `.ai/memory/*`
2. Regenerate `.ai/generated/context.md` if it is missing, empty, or outdated

Never store secrets in Threadbase files.

<!-- threadbase:start AGENTS.md -->
# Threadbase Agent Instructions

Before coding:

1. Read `.ai/rules.md`
2. Read `.ai/generated/context.md`
3. If `.ai/generated/context.md` is missing or empty, generate it from scratch using `.ai/prompts/generate_context.md`

After coding:

1. Update relevant memory files in `.ai/memory/*`
2. Regenerate `.ai/generated/context.md` if it is missing, empty, or outdated

Never store secrets in Threadbase files.
<!-- threadbase:end AGENTS.md -->
