# Example Workflow

## 1. Initialize Threadbase

Run:

```bash
threadbase init
```

This creates the `.ai/` structure and agent instruction files.

It also creates adapter files for major coding agents such as Codex, Claude, Gemini, Copilot, Cursor, Continue, Windsurf, and Cline.

If you want those Threadbase files to stay local and untracked, run:

```bash
threadbase init --local
```

## 2. Before Coding

An agent reads:

- `.ai/rules.md`
- `.ai/generated/context.md`

## 3. After Meaningful Work

Add a new memory entry such as:

`.ai/memory/changes/20260517-1600-add-auth-flow.md`

Example:

```md
---
id: chg-auth-flow
type: change
created_at: 2026-05-17T16:00:00Z
summary: Added the first authentication flow
---

## Context

The app previously had no sign-in flow.

## Details

Added email login, session handling, and route guards.
```

## 4. Refresh Context

If `.ai/generated/context.md` is missing, empty, or older than the memory source data, regenerate it using `.ai/prompts/generate_context.md`.
