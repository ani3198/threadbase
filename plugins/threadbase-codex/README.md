# Threadbase Codex Plugin

This plugin adds a Threadbase workflow skill for Codex.

It does not replace the `threadbase` CLI. Instead, it helps Codex use the same repo-native memory workflow consistently:

- initialize Threadbase in the current repository
- bootstrap the first `.ai/generated/context.md`
- regenerate stale context
- update shared memory after meaningful work

## Install In Codex

From a local checkout of this repository:

```bash
codex plugin marketplace add /absolute/path/to/threadbase
```

Or from GitHub:

```bash
codex plugin marketplace add ani3198/threadbase --ref main --sparse .agents/plugins --sparse plugins
```

Then restart Codex, open the plugin directory, and install `Threadbase Codex`.

## What It Uses

- Marketplace: `.agents/plugins/marketplace.json`
- Plugin root: `plugins/threadbase-codex/`
- Bundled skill: `skills/threadbase-workflow/SKILL.md`

The plugin is intentionally thin. The `threadbase` CLI remains the source of truth for creating and maintaining the repository structure.
