# Threadbase V1 Schema

## Source of Truth

- Authoritative project memory lives in `.ai/memory/*`.
- `.ai/generated/index.md` is derived and disposable.
- `.ai/generated/context.md` is derived and disposable.
- Generated files should stay compact; they are routing aids, not a second memory store.

## Memory Folders

- `.ai/memory/decisions/`: architectural and product decisions.
- `.ai/memory/changes/`: notable implementation changes.
- `.ai/memory/requirements/`: evolving requirements and constraints.
- `.ai/memory/issues/`: known bugs, risks, and open problems.

## Generated Files

- `.ai/generated/index.md`: compact routing map for where to look first.
- `.ai/generated/context.md`: compact operational summary for current architecture and state.

## File Naming

- One memory entry per file.
- Use: `YYYYMMDD-HHMM-short-slug.md`

Example:

`20260517-1430-add-init-command.md`

## Required Frontmatter

- `id`
- `type`
- `created_at`
- `summary`

## Minimum Body Structure

Every memory entry should include:

- `## Context`
- `## Details`

## Compaction Guidance

- Keep long-form history in `.ai/memory/*`, not in generated files.
- If one category accumulates many narrow entries, create a rollup memory entry instead of listing all of them in active context.
- Prefer a small index plus a small context file over one growing summary file.
