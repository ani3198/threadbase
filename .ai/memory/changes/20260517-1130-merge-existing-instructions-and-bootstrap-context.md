---
id: chg-merge-and-bootstrap
type: change
created_at: 2026-05-17T11:30:00Z
summary: Existing shared instruction files are merged instead of skipped, and first-session context generation is bootstrapped explicitly.
---

## Context

Real repositories often already contain files like `AGENTS.md`, `CLAUDE.md`, or `.github/copilot-instructions.md`. Skipping those files would make Threadbase silently fail to wire itself into the repo.

## Details

`threadbase init` now merges a managed Threadbase block into common existing instruction files instead of skipping them. The generated `.ai/generated/context.md` starts empty on purpose, and the CLI prints a bootstrap prompt that users can paste into their coding agent to create the first context from scratch.
