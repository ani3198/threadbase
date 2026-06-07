---
generated_at: 2026-06-07T15:43:21+05:30
source_file_count: 8
---

# Project Index

## Repo Hotspots

- `src/templates.ts`: generated Threadbase files, rules, prompts, config defaults, and agent adapter templates.
- `src/init.ts`: `threadbase init` file creation, managed-block merge behavior, and `--local` `.gitignore` handling.
- `src/cli.ts`: CLI argument handling and bootstrap output shown after initialization.
- `plugins/threadbase-codex/` and `.agents/plugins/marketplace.json`: repo-local Codex plugin and marketplace entry.
- `README.md`, `assets/threadbase-demo.gif`, and `scripts/render_linkedin_demo_gif.py`: product positioning, demo asset, and social/demo renderer.

## Memory Hotspots

- `.ai/memory/decisions/20260517-1015-markdown-as-source-of-truth.md`: canonical memory format choice.
- `.ai/memory/decisions/20260517-1030-node-typescript-cli.md`: runtime and packaging decision.
- `.ai/memory/changes/20260607-1543-index-first-compact-context.md`: index-first workflow and compact-context guidance.
- `.ai/memory/changes/20260522-1825-multi-repo-demo-renderer.md`: latest demo-asset and renderer changes.
- `.ai/memory/issues/20260517-1200-no-regenerate-command-yet.md`: current gap around dedicated refresh/regenerate commands.

## Task Routing

- For adapter or instruction changes, start with `src/templates.ts`, then update the dogfooded root files if needed.
- For `threadbase init` behavior, start with `src/init.ts` and `src/cli.ts`.
- For compact-context behavior, start with `.ai/rules.md`, `.ai/prompts/generate_index.md`, `.ai/prompts/generate_context.md`, and `.ai/config.yml`.
- For docs or launch-story changes, start with `README.md` and the demo assets/scripts.

## Active Watchouts

- Generated files should stay compact; use this index to find detail instead of loading all memory by default.
- There is still no dedicated CLI `refresh` or `doctor` command, so regeneration depends on agent workflow compliance.
- The repo is dogfooded, so product-level behavior should stay reflected in the root `.ai/*` and adapter files here.
