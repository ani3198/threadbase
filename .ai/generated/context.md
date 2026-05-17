---
generated_at: 2026-05-17T12:15:00Z
source_file_count: 6
---

# Project Context

## Architecture

Threadbase is a Node.js and TypeScript CLI distributed through npm. The core command is `threadbase init`, which creates a shared `.ai/` memory structure plus adapter files for multiple coding agents. The canonical memory store is `.ai/memory/*` as small Markdown files. `.ai/generated/context.md` is a derived summary intended for quick agent onboarding.

## Current State

The project is published on npm as `threadbase@0.1.0`. The CLI supports `threadbase init`, `--force`, and `--local`. It generates adapter files for Codex, Claude, Gemini, Copilot, Cursor, Continue, Windsurf, and Cline. Existing shared instruction files are merged instead of skipped, and first-session context generation is bootstrapped by an explicit prompt printed after initialization.

## Constraints

- V1 should remain lightweight and focused on initialization, templates, adapters, and documentation.
- `.ai/memory/*` is the source of truth.
- `.ai/generated/context.md` is derived and may be created from scratch when memory is still empty.
- The product should stay repo-native, git-native, and agent-agnostic.

## Recent Changes

- Expanded adapter coverage to Gemini, Continue, Windsurf, and Cline.
- Added merge behavior for existing instruction files such as `AGENTS.md`.
- Switched first-session behavior so `context.md` starts empty and is generated from scratch by the active agent.

## Important Decisions

- Canonical project memory uses small Markdown files rather than JSON or JSONL.
- The CLI is built in Node.js and TypeScript and distributed through npm.
- V1 intentionally does not include a separate regenerate command or hosted backend.

## Known Issues

- Context regeneration still depends on agent compliance because there is no dedicated CLI regenerate command in V1.
- The install and onboarding story is strong for npm users, but broader adoption still depends on clearer launch materials and ecosystem education.
