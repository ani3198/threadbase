<!-- threadbase:start .ai/schema.md -->
# Threadbase V1 Schema

## Source of Truth

- Authoritative project memory lives in `.ai/memory/*`.
- `.ai/generated/context.md` is derived and disposable.

## Memory Folders

- `.ai/memory/decisions/`: architectural and product decisions.
- `.ai/memory/changes/`: notable implementation changes.
- `.ai/memory/requirements/`: evolving requirements and constraints.
- `.ai/memory/issues/`: known bugs, risks, and open problems.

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
<!-- threadbase:end .ai/schema.md -->
