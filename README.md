# Threadbase

Threadbase makes the repository itself the memory layer for AI-assisted development.

Instead of keeping project context trapped inside one chat thread, one IDE, or one vendor-specific memory system, Threadbase stores it in plain Markdown inside the repo. That means your architecture decisions, recent changes, requirements, and known issues live alongside the code, under version control, where any coding agent can use them.

## In 20 Seconds

Pain:

- you explain the same repo to Claude
- then re-explain it to Codex
- then re-explain it again to Cursor or Copilot

Payoff:

- run `threadbase init` once in the repo
- keep shared project memory in `.ai/` under Git
- let different agents read the same context instead of starting from zero

![Threadbase terminal demo](https://raw.githubusercontent.com/ani3198/threadbase/main/assets/threadbase-demo.gif)

## Why This Matters

Threadbase lets you switch from Claude to Codex to Cursor without re-explaining the project.

Example:

1. Use Claude to reason through an auth refactor and record the decision in `.ai/memory/decisions/`.
2. Switch to Codex to implement the code changes.
3. Open Cursor later to polish the UI and fix follow-up issues.

Each agent reads the same `.ai/generated/index.md`, `.ai/generated/context.md`, and `.ai/memory/*` instead of relying on a private vendor-specific memory thread.

## Inspect A Real Setup

Threadbase is dogfooded in this repository.

You can inspect a real setup here:

- [`.ai/rules.md`](https://github.com/ani3198/threadbase/blob/main/.ai/rules.md)
- [`.ai/memory/`](https://github.com/ani3198/threadbase/tree/main/.ai/memory)
- [`.ai/generated/index.md`](https://github.com/ani3198/threadbase/blob/main/.ai/generated/index.md)
- [`.ai/generated/context.md`](https://github.com/ani3198/threadbase/blob/main/.ai/generated/context.md)
- [`AGENTS.md`](https://github.com/ani3198/threadbase/blob/main/AGENTS.md)
- [`CLAUDE.md`](https://github.com/ani3198/threadbase/blob/main/CLAUDE.md)
- [`GEMINI.md`](https://github.com/ani3198/threadbase/blob/main/GEMINI.md)

## What Threadbase Is

Threadbase is:

- repo-native: project memory lives in the repository
- git-native: memory is stored as normal files and folders that work with commits, diffs, branches, and reviews
- agent-agnostic: the core memory is plain Markdown, and the tool-specific adapter files all point agents at the same shared context
- lightweight: no backend, database, daemon, browser UI, or cloud dependency

Threadbase is not:

- a SaaS memory product
- a vector database
- a workflow orchestrator
- a tool that only works with one coding assistant

## Why This Exists

Teams repeatedly re-explain the same project context to different agents:

- what the architecture looks like
- what changed recently
- what constraints matter
- what issues are still open

Threadbase solves that by making those facts durable and versioned inside the codebase itself.

## Core Idea

Threadbase creates a small `.ai/` directory in a repository.

The important rule is simple:

- `.ai/memory/*` is the source of truth
- `.ai/generated/index.md` is a compact routing map into that memory and the codebase
- `.ai/generated/context.md` is a compact operational summary derived from that memory
- adapter files such as `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md` tell different agents to read the same shared context

So the memory model is shared, even if the agents are different.

## How It Works

1. Run `threadbase init` in a repository.
   Run it from the actual repository root or the agent's working directory for that project, not from a parent folder that contains multiple repos.
2. Threadbase creates the shared memory structure in `.ai/` plus agent-specific adapter files.
   If common instruction files such as `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, or `.github/copilot-instructions.md` already exist, Threadbase merges its own managed guidance into them instead of skipping them.
3. `.ai/generated/index.md` and `.ai/generated/context.md` start empty on purpose.
4. On the first session, an agent should generate the first index from `.ai/prompts/generate_index.md`, then generate the first context from `.ai/prompts/generate_context.md`.
5. Before deeper implementation work, the agent reads `.ai/generated/index.md` first, then opens only the relevant memory or source files on demand.
6. After meaningful work, the agent adds or updates memory entries in `.ai/memory/*`.
7. When generated files become stale, the agent regenerates `.ai/generated/index.md` and `.ai/generated/context.md` from the memory files.

This keeps the repo usable across sessions, branches, and different AI tools without changing the underlying memory model.

## Why The Index Matters

Without an index, `.ai/generated/context.md` tends to keep growing because it has to do two jobs at once:

- summarize current state
- tell agents where to look next

Threadbase now separates those jobs:

- `.ai/generated/index.md` is a compact file-routing map
- `.ai/generated/context.md` is a compact operational summary
- `.ai/memory/*` keeps the durable detail

That keeps always-read context smaller and lets agents pull in detail only when the task actually needs it.

## Supported Agents

Threadbase currently generates adapter files for:

- Codex via `AGENTS.md`
- Claude Code via `CLAUDE.md`
- Gemini CLI / Gemini Code Assist via `GEMINI.md`
- GitHub Copilot via `.github/copilot-instructions.md`
- Cursor via `.cursor/rules/threadbase.mdc`
- Continue via `.continue/rules/threadbase.md`
- Windsurf via `.windsurf/rules/threadbase.md`
- Cline via `.clinerules/threadbase.md`

These files are adapters, not separate memory systems. They all point back to the same repo-native Threadbase memory.

## Codex Plugin

Threadbase now also includes a repo-local Codex plugin at [`plugins/threadbase-codex`](https://github.com/ani3198/threadbase/tree/main/plugins/threadbase-codex).

The plugin does not replace the CLI. It gives Codex a bundled Threadbase workflow skill so Codex can:

- initialize Threadbase in the current repo
- bootstrap the first `.ai/generated/context.md`
- regenerate stale context
- update shared memory after meaningful work

Install the plugin in Codex from a local checkout:

```bash
codex plugin marketplace add /absolute/path/to/threadbase
```

Or add the marketplace from GitHub:

```bash
codex plugin marketplace add ani3198/threadbase --ref main --sparse .agents/plugins --sparse plugins
```

Then restart Codex, open the plugin directory, and install `Threadbase Codex`.

## Install

```bash
npm install -g threadbase
```

Then in any repository:

```bash
threadbase init
```

Important: run `threadbase init` inside the actual project repository or agent workspace directory you want to give memory to.

If you want the generated Threadbase files to stay local and untracked in your current working tree:

```bash
threadbase init --local
```

After `init`, Threadbase prints a ready-to-paste bootstrap prompt you can give your coding agent to generate the first `.ai/generated/context.md`.

## Commands

Initialize Threadbase in the current repository:

```bash
threadbase init
```

Run this command from the project root or the agent workspace root for that repository.

If shared instruction files already exist, Threadbase merges in a managed Threadbase block instead of replacing the existing file.

`threadbase init` creates an intentionally empty `.ai/generated/context.md` and prints a bootstrap prompt for generating the first context from scratch.

Initialize Threadbase and add its generated files to `.gitignore`:

```bash
threadbase init --local
```

Overwrite only Threadbase-managed starter files:

```bash
threadbase init --force
```

`--force` is safe by design:

- it rewrites starter templates managed by Threadbase
- it refreshes Threadbase-managed blocks inside shared instruction files
- it recreates missing directories
- it does not delete unknown files
- it does not rewrite files under `.ai/memory/*`

`--local` adds Threadbase-managed paths to `.gitignore`:

- `.ai/`
- `AGENTS.md`
- `CLAUDE.md`
- `GEMINI.md`
- `.cursor/rules/threadbase.mdc`
- `.github/copilot-instructions.md`
- `.continue/rules/threadbase.md`
- `.windsurf/rules/threadbase.md`
- `.clinerules/threadbase.md`

## Generated Structure

```text
.ai/
├── config.yml
├── generated/
│   ├── index.md
│   └── context.md
├── memory/
│   ├── changes/
│   ├── decisions/
│   ├── issues/
│   └── requirements/
├── prompts/
│   ├── generate_index.md
│   └── generate_context.md
├── rules.md
└── schema.md

AGENTS.md
CLAUDE.md
GEMINI.md
.continue/rules/threadbase.md
.clinerules/threadbase.md
.cursor/rules/threadbase.mdc
.github/copilot-instructions.md
.windsurf/rules/threadbase.md
```

What matters most in that structure:

- `.ai/memory/*` is the authoritative memory layer
- `.ai/generated/index.md` is a compact routing layer for finding the right files fast
- `.ai/generated/context.md` is a compact generated summary for current state and starts empty until an agent creates the first version
- adapter files at the repo root or tool-specific folders help different agents discover the same memory

## Example Workflow

1. Open the actual project repository or agent workspace root.
2. Run `threadbase init`.
3. Paste the bootstrap prompt from `threadbase init` into your coding agent to generate the first `.ai/generated/index.md` and `.ai/generated/context.md`.
4. Let your coding agent read `.ai/generated/index.md` first, then open only the relevant files it points to.
5. Read `.ai/generated/context.md` when the task needs broader project state, active constraints, or recent cross-cutting changes.
5. Make code changes.
6. Record important changes, decisions, requirements, or issues in `.ai/memory/*`.
7. Regenerate `.ai/generated/index.md` and `.ai/generated/context.md` when they become stale.

See [examples/workflow.md](https://github.com/ani3198/threadbase/blob/main/examples/workflow.md) for a simple end-to-end example.
See [examples/sample-repo](https://github.com/ani3198/threadbase/tree/main/examples/sample-repo) for a sample initialized repository snapshot.
