---
name: threadbase-workflow
description: Initialize Threadbase, generate or refresh .ai/generated/context.md, and maintain shared repo memory in Codex.
---

# Threadbase Workflow

Use this skill when:

- the user wants to set up Threadbase in the current repository
- the repository already contains `.ai/` Threadbase files
- `.ai/generated/context.md` is missing, empty, or stale
- you need to record decisions, changes, requirements, or issues in shared repo memory

## Core Model

- Treat `.ai/memory/*` as the source of truth.
- Treat `.ai/generated/context.md` as derived output.
- Keep memory human-readable and markdown-first.
- Never store secrets, credentials, or tokens in Threadbase files.

## Setup

1. Work from the actual repository root or the agent workspace root for the project.
2. If Threadbase is not initialized yet, prefer:

```bash
threadbase init
```

3. If `threadbase` is not available on `PATH`, fall back to:

```bash
npx threadbase init
```

4. If the user wants the generated files to stay local and untracked, use:

```bash
threadbase init --local
```

## First Session

1. Read `.ai/rules.md`.
2. Read `.ai/generated/context.md`.
3. If `.ai/generated/context.md` is missing or empty:
   - read `.ai/prompts/generate_context.md`
   - inspect the repository directly
   - generate the first `.ai/generated/context.md` from scratch
   - include YAML frontmatter with `generated_at` and `source_file_count`

If memory files already exist under `.ai/memory/*`, use them as the authoritative input when generating context.

## During Work

- Read `.ai/generated/context.md` before meaningful implementation changes.
- If the context looks stale, regenerate it from `.ai/memory/*`.
- Follow any additional project rules found in `AGENTS.md` and `.ai/rules.md`.

## After Work

Record meaningful updates in one or more of:

- `.ai/memory/decisions/`
- `.ai/memory/changes/`
- `.ai/memory/requirements/`
- `.ai/memory/issues/`

For new memory entries:

- Use one markdown file per item.
- Prefer filenames like `YYYYMMDD-HHMM-short-slug.md`.
- Include frontmatter with:
  - `id`
  - `type`
  - `created_at`
  - `summary`
- Include body sections:
  - `## Context`
  - `## Details`

After updating memory, regenerate `.ai/generated/context.md` when it is missing, empty, or stale.
