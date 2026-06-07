---
generated_at: 2026-06-07T15:43:21+05:30
source_file_count: 8
---

# Project Context

## Architecture

- Threadbase is a Node.js and TypeScript CLI distributed through npm as `threadbase`.
- The core CLI contract is still repo-native initialization: `threadbase init` creates `.ai/` memory folders plus agent adapter files that point back to the same shared memory.
- Canonical memory lives in small Markdown files under `.ai/memory/*`, while `.ai/generated/index.md` and `.ai/generated/context.md` are derived helper files.
- The repo also now ships a repo-local Codex plugin and a reusable social/demo renderer that can show real Threadbase-enabled repositories instead of only scaffolding.

## Current State

- The package is published on npm as `threadbase@0.3.0`.
- The CLI supports `threadbase init`, `--force`, and `--local`.
- Generated adapters cover Codex, Claude, Gemini, GitHub Copilot, Cursor, Continue, Windsurf, and Cline.
- Existing shared instruction files are merged instead of skipped, and first-session generation is bootstrapped by a prompt printed after initialization.
- Agents are now expected to read `.ai/generated/index.md` first and use `.ai/generated/context.md` selectively when broader current-state context is needed.
- The repository itself is dogfooded with real `.ai/` memory and a Codex plugin under `plugins/threadbase-codex`.

## Constraints

- V1 should remain lightweight and focused on initialization, templates, adapters, and documentation.
- `.ai/memory/*` is the source of truth.
- `.ai/generated/index.md` and `.ai/generated/context.md` are derived and may be created from scratch when memory is still empty.
- Generated files should stay compact so they reduce, rather than increase, always-on token usage.
- The product should stay repo-native, git-native, and agent-agnostic.

## Recent Changes

- Expanded adapter coverage to Gemini, Continue, Windsurf, and Cline.
- Added merge behavior for existing instruction files such as `AGENTS.md`.
- Switched first-session behavior so `context.md` starts empty and is generated from scratch by the active agent.
- Added a repo-local Codex plugin plus a workflow skill for initialization, context bootstrap, and memory maintenance.
- Extended the LinkedIn/demo renderer to build a combined real-world asset from `emalpha_user_interface` and `emgpt`, covering both first-session and memory-backed repo flows.
- Added an index-first workflow so agents can use `.ai/generated/index.md` to locate relevant files without loading all project memory by default.
- Added compact-context guidance across prompts, config, schema, adapters, and docs.

## Important Decisions

- Canonical project memory uses small Markdown files rather than JSON or JSONL.
- The CLI is built in Node.js and TypeScript and distributed through npm.
- V1 intentionally does not include a separate regenerate command or hosted backend.
- Existing instruction files should be merged with managed Threadbase blocks instead of being skipped or overwritten wholesale.
- Generated files should stay small and specialized: index for routing, context for current state, memory for durable detail.

## Known Issues

- Context regeneration still depends on agent compliance because there is no dedicated CLI regenerate command in V1.
- The install and onboarding story is strong for npm users, but broader adoption still depends on sustained ecosystem education and examples that prove the workflow in real repos.
