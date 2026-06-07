export type ManagedTemplate = {
  path: string;
  contents: string;
  mode?: "replace" | "merge_markdown";
};

export const firstContextBootstrapPrompt = `Read \`.ai/rules.md\`, \`.ai/config.yml\`, \`.ai/prompts/generate_index.md\`, and \`.ai/prompts/generate_context.md\`. If \`.ai/generated/index.md\` is missing or empty, generate it first. If \`.ai/generated/context.md\` is missing or empty, generate it next. Use any existing files in \`.ai/memory/*\` if present, but if memory is still empty, derive the first index and context from the codebase, README, package manifests, configuration files, and docs. Keep both files compact, respect any limits in \`.ai/config.yml\`, and include \`generated_at\` and \`source_file_count\` in YAML frontmatter for generated outputs.`;

export const localIgnoreEntries = [
  ".ai/",
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  ".cursor/rules/threadbase.mdc",
  ".github/copilot-instructions.md",
  ".continue/rules/threadbase.md",
  ".windsurf/rules/threadbase.md",
  ".clinerules/threadbase.md"
];

export const managedTemplates: ManagedTemplate[] = [
  {
    path: ".ai/rules.md",
    mode: "merge_markdown",
    contents: `# Threadbase Rules

Read \`.ai/generated/index.md\` before making meaningful code changes.

## Expectations

- Treat \`.ai/memory/*\` as the source of truth.
- Treat \`.ai/generated/index.md\` as the default routing layer for where to look next.
- Read \`.ai/generated/context.md\` when the task needs broader project state, active constraints, or recent cross-cutting changes.
- Open individual memory files only when they are relevant to the active task.
- Update memory after important implementation changes, decisions, or newly discovered issues.
- Regenerate \`.ai/generated/index.md\` if it is missing, empty, or outdated.
- Regenerate \`.ai/generated/context.md\` if it is missing, empty, or outdated.
- If \`.ai/generated/index.md\` is missing or empty during the first session, generate it from scratch before meaningful implementation work.
- If \`.ai/generated/context.md\` is missing or empty during the first session, generate it from scratch before meaningful implementation work.
- Never store secrets, tokens, API keys, or credentials in Threadbase files.

## Safety

- Keep memory entries small, focused, and append-only.
- Prefer one markdown file per decision, change, requirement, or issue.
- Keep generated files compact. They should point to detail, not duplicate all of it.
- If \`.ai/generated/context.md\` starts getting long, compress it instead of appending more detail.
- Do not manually maintain \`.ai/generated/context.md\`; regenerate it from memory.
`
  },
  {
    path: ".ai/prompts/generate_context.md",
    mode: "merge_markdown",
    contents: `# Generate Threadbase Context

You are generating \`.ai/generated/context.md\` for this repository.

## Goal

Create a compact, information-dense project context that helps coding agents get oriented quickly.

## Inputs

Read all markdown files under:

- \`.ai/memory/decisions/\`
- \`.ai/memory/changes/\`
- \`.ai/memory/requirements/\`
- \`.ai/memory/issues/\`

Treat those files as the source of truth.

If those memory folders are still empty, inspect the repository directly to create the first context from scratch.

Use sources such as:

- README files
- package manifests
- configuration files
- source code
- docs and design notes

## Output Rules

- Write to \`.ai/generated/context.md\`.
- Read \`.ai/config.yml\` first and honor any context size limits defined there.
- Use YAML frontmatter with:
  - \`generated_at\`
  - \`source_file_count\`
- If no memory files exist yet, set \`source_file_count: 0\`.
- Keep the summary concise and architecture-focused.
- Treat \`.ai/generated/context.md\` as a compact operational summary, not as the full memory store.
- Assume \`.ai/generated/index.md\` handles file discovery, so this file should focus on current state, constraints, and high-signal recent context.
- Target roughly 400-800 words and stay under 120 lines unless the repo genuinely requires more.
- Keep each section to at most 3-5 bullets.
- Keep each bullet short and high-signal.
- Prefer one rollup bullet over a long chronological list.
- Omit stale or superseded detail that no longer changes current implementation choices.
- Prefer concrete implementation facts over vague prose.
- Mention contradictions or open questions plainly.

## Required Sections

1. Architecture
2. Current State
3. Constraints
4. Recent Changes
5. Important Decisions
6. Known Issues
`
  },
  {
    path: ".ai/prompts/generate_index.md",
    mode: "merge_markdown",
    contents: `# Generate Threadbase Index

You are generating \`.ai/generated/index.md\` for this repository.

## Goal

Create a compact file-routing index that helps agents find the right files quickly without loading all project memory into active context.

## Inputs

Read:

- \`.ai/memory/decisions/\`
- \`.ai/memory/changes/\`
- \`.ai/memory/requirements/\`
- \`.ai/memory/issues/\`

If those memory folders are still empty, inspect the repository directly.

Use sources such as:

- README files
- package manifests
- configuration files
- source directories
- docs and design notes

## Output Rules

- Write to \`.ai/generated/index.md\`.
- Use YAML frontmatter with:
  - \`generated_at\`
  - \`source_file_count\`
- Read \`.ai/config.yml\` first and honor any index or context size limits defined there.
- Keep this file path-heavy and concise.
- Target roughly 200-500 words and stay under 80 lines unless the repo genuinely requires more.
- Prefer relative file paths and one-line descriptions.
- Keep each section to at most 3-5 bullets.
- Focus on where to look, not on retelling all history.

## Required Sections

1. Repo Hotspots
2. Memory Hotspots
3. Task Routing
4. Active Watchouts
`
  },
  {
    path: ".ai/generated/context.md",
    contents: ``
  },
  {
    path: ".ai/generated/index.md",
    contents: ``
  },
  {
    path: ".ai/schema.md",
    mode: "merge_markdown",
    contents: `# Threadbase V1 Schema

## Source of Truth

- Authoritative project memory lives in \`.ai/memory/*\`.
- \`.ai/generated/index.md\` is derived and disposable.
- \`.ai/generated/context.md\` is derived and disposable.
- Generated files should stay compact; they are routing aids, not a second memory store.

## Memory Folders

- \`.ai/memory/decisions/\`: architectural and product decisions.
- \`.ai/memory/changes/\`: notable implementation changes.
- \`.ai/memory/requirements/\`: evolving requirements and constraints.
- \`.ai/memory/issues/\`: known bugs, risks, and open problems.

## Generated Files

- \`.ai/generated/index.md\`: compact routing map for where to look first.
- \`.ai/generated/context.md\`: compact operational summary for current architecture and state.

## File Naming

- One memory entry per file.
- Use: \`YYYYMMDD-HHMM-short-slug.md\`

Example:

\`20260517-1430-add-init-command.md\`

## Required Frontmatter

- \`id\`
- \`type\`
- \`created_at\`
- \`summary\`

## Minimum Body Structure

Every memory entry should include:

- \`## Context\`
- \`## Details\`

## Compaction Guidance

- Keep long-form history in \`.ai/memory/*\`, not in generated files.
- If one category accumulates many narrow entries, create a rollup memory entry instead of listing all of them in active context.
- Prefer a small index plus a small context file over one growing summary file.
`
  },
  {
    path: ".ai/config.yml",
    contents: `version: 1
index_file: .ai/generated/index.md
context_file: .ai/generated/context.md
memory_root: .ai/memory
generate_index_prompt: .ai/prompts/generate_index.md
generate_context_prompt: .ai/prompts/generate_context.md
index_max_lines: 80
context_max_lines: 120
index_target_words: 400
context_target_words: 800
context_section_item_limit: 5
`
  },
  {
    path: "AGENTS.md",
    mode: "merge_markdown",
    contents: `# Threadbase Agent Instructions

Before coding:

1. Read \`.ai/rules.md\`
2. Read \`.ai/generated/index.md\`
3. If \`.ai/generated/index.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_index.md\`
4. Read \`.ai/generated/context.md\` when the task needs broader project state, active constraints, or recent cross-cutting changes
5. If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\`
6. Use \`.ai/generated/index.md\` to open only the relevant files in \`.ai/memory/*\` or the codebase, instead of loading everything

After coding:

1. Update relevant memory files in \`.ai/memory/*\`
2. Regenerate \`.ai/generated/index.md\` if it is missing, empty, or outdated
3. Regenerate \`.ai/generated/context.md\` if it is missing, empty, or outdated

Never store secrets in Threadbase files.
`
  },
  {
    path: "CLAUDE.md",
    mode: "merge_markdown",
    contents: `# Threadbase Instructions for Claude Code

- Read \`.ai/rules.md\` before starting implementation work.
- Read \`.ai/generated/index.md\` first to locate the right files quickly.
- If \`.ai/generated/index.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_index.md\` before meaningful implementation work.
- Read \`.ai/generated/context.md\` when the task needs broader architecture, active constraints, or recent cross-cutting changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Keep generated files compact and open specific memory files on demand.
- Treat \`.ai/memory/*\` as authoritative.
- Record meaningful changes, decisions, requirements, and issues in small markdown files.
- Never store secrets in Threadbase memory.
`
  },
  {
    path: "GEMINI.md",
    mode: "merge_markdown",
    contents: `# Threadbase Instructions for Gemini CLI

- Read \`.ai/rules.md\` and \`.ai/generated/index.md\` before making meaningful code changes.
- If \`.ai/generated/index.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_index.md\` before meaningful implementation work.
- Read \`.ai/generated/context.md\` when the task needs broader project state, active constraints, or recent cross-cutting changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Keep generated files compact and use \`.ai/memory/*\` selectively on demand.
- Treat \`.ai/memory/*\` as the authoritative project memory.
- Record meaningful changes, decisions, requirements, and issues in small markdown files.
- Regenerate \`.ai/generated/index.md\` and \`.ai/generated/context.md\` if they are missing, empty, or outdated.
- Never store secrets, tokens, API keys, or credentials in Threadbase files.
`
  },
  {
    path: ".cursor/rules/threadbase.mdc",
    contents: `---
description: Threadbase repository memory workflow
alwaysApply: true
---

Read \`.ai/rules.md\` and \`.ai/generated/index.md\` before making meaningful changes.

If \`.ai/generated/index.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_index.md\` before meaningful implementation work.

Read \`.ai/generated/context.md\` when the task needs broader project state, active constraints, or recent cross-cutting changes.

If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.

Keep generated files compact and only drill into specific memory files when needed for the active task.

Treat \`.ai/memory/*\` as the source of truth.

After important work:

- update memory
- regenerate index/context if missing or outdated

Never store secrets in Threadbase files.
`
  },
  {
    path: ".github/copilot-instructions.md",
    mode: "merge_markdown",
    contents: `# Threadbase Instructions for GitHub Copilot

- Read \`.ai/generated/index.md\` before making important changes.
- If \`.ai/generated/index.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_index.md\` before meaningful implementation work.
- Read \`.ai/generated/context.md\` when the task needs broader project state, active constraints, or recent cross-cutting changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Keep generated files compact and only open relevant files under \`.ai/memory/*\` when deeper detail is needed.
- Use \`.ai/memory/*\` as the source of truth for decisions, changes, requirements, and issues.
- Update project memory after meaningful work.
- Regenerate index/context from memory when either file is missing, empty, or stale.
- Do not store secrets in Threadbase files.
`
  },
  {
    path: ".continue/rules/threadbase.md",
    contents: `# Threadbase Rule

- Read \`.ai/generated/index.md\` before making meaningful code changes.
- If \`.ai/generated/index.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_index.md\` before meaningful implementation work.
- Read \`.ai/generated/context.md\` when the task needs broader project state, active constraints, or recent cross-cutting changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Keep generated files compact and only drill into relevant memory files on demand.
- Treat \`.ai/memory/*\` as the source of truth for decisions, changes, requirements, and issues.
- Update Threadbase memory after important implementation work.
- Regenerate \`.ai/generated/index.md\` and \`.ai/generated/context.md\` when they are missing, empty, or stale.
- Never store secrets in Threadbase files.
`
  },
  {
    path: ".windsurf/rules/threadbase.md",
    contents: `---
trigger: always_on
description: Threadbase project memory workflow
---

# Threadbase Rule

- Read \`.ai/generated/index.md\` before making meaningful code changes.
- If \`.ai/generated/index.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_index.md\` before meaningful implementation work.
- Read \`.ai/generated/context.md\` when the task needs broader project state, active constraints, or recent cross-cutting changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Keep generated files compact and only drill into relevant memory files on demand.
- Treat \`.ai/memory/*\` as the source of truth for decisions, changes, requirements, and issues.
- Update Threadbase memory after important implementation work.
- Regenerate \`.ai/generated/index.md\` and \`.ai/generated/context.md\` when they are missing, empty, or stale.
- Never store secrets in Threadbase files.
`
  },
  {
    path: ".clinerules/threadbase.md",
    contents: `# Threadbase Rule

- Read \`.ai/generated/index.md\` before making meaningful code changes.
- If \`.ai/generated/index.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_index.md\` before meaningful implementation work.
- Read \`.ai/generated/context.md\` when the task needs broader project state, active constraints, or recent cross-cutting changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Keep generated files compact and only drill into relevant memory files on demand.
- Treat \`.ai/memory/*\` as the source of truth for decisions, changes, requirements, and issues.
- Update Threadbase memory after important implementation work.
- Regenerate \`.ai/generated/index.md\` and \`.ai/generated/context.md\` when they are missing, empty, or stale.
- Never store secrets in Threadbase files.
`
  }
];

export const memoryDirectories = [
  ".ai/memory/decisions",
  ".ai/memory/changes",
  ".ai/memory/requirements",
  ".ai/memory/issues"
];
