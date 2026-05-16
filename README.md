# Threadbase

Threadbase makes the repository itself the memory layer for AI-assisted development.

Instead of keeping project context trapped inside one chat thread, one IDE, or one vendor-specific memory system, Threadbase stores it in plain Markdown inside the repo. That means your architecture decisions, recent changes, requirements, and known issues live alongside the code, under version control, where any coding agent can use them.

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
- `.ai/generated/context.md` is derived from that memory
- adapter files such as `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md` tell different agents to read the same shared context

So the memory model is shared, even if the agents are different.

## How It Works

1. Run `threadbase init` in a repository.
2. Threadbase creates the shared memory structure in `.ai/` plus agent-specific adapter files.
3. Before coding, an agent reads `.ai/rules.md` and `.ai/generated/context.md`.
4. After meaningful work, the agent adds or updates memory entries in `.ai/memory/*`.
5. When context becomes stale, the agent regenerates `.ai/generated/context.md` from the memory files.

This keeps the repo usable across sessions, branches, and different AI tools without changing the underlying memory model.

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

## Install

```bash
npm install -g threadbase
```

Then in any repository:

```bash
threadbase init
```

If you want the generated Threadbase files to stay local and untracked in your current working tree:

```bash
threadbase init --local
```

Until the first npm release is published, local development still uses:

```bash
npm install
npm run build
npm link
```

## Commands

Initialize Threadbase in the current repository:

```bash
threadbase init
```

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
│   └── context.md
├── memory/
│   ├── changes/
│   ├── decisions/
│   ├── issues/
│   └── requirements/
├── prompts/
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
- `.ai/generated/context.md` is a compact generated summary for fast agent onboarding
- adapter files at the repo root or tool-specific folders help different agents discover the same memory

## Example Workflow

1. Initialize Threadbase in a repository.
2. Let your coding agent read `.ai/generated/context.md` before making meaningful changes.
3. Make code changes.
4. Record important changes, decisions, requirements, or issues in `.ai/memory/*`.
5. Regenerate `.ai/generated/context.md` when it becomes stale.

See [examples/workflow.md](/Users/aniketrode/Documents/Threadbase/threadbase/examples/workflow.md) for a simple end-to-end example.
See [examples/sample-repo](/Users/aniketrode/Documents/Threadbase/threadbase/examples/sample-repo) for a sample initialized repository snapshot.

## Development

```bash
npm run check
npm run build
```

## Publishing

```bash
npm login
npm whoami
npm publish
```

`prepublishOnly` runs typecheck and build before publish so the npm package includes the compiled CLI.
