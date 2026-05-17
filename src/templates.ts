export type ManagedTemplate = {
  path: string;
  contents: string;
  mode?: "replace" | "merge_markdown";
};

export const firstContextBootstrapPrompt = `Read \`.ai/rules.md\` and \`.ai/prompts/generate_context.md\`. If \`.ai/generated/context.md\` is missing or empty, inspect this repository and generate the first \`.ai/generated/context.md\` from scratch. Use any existing files in \`.ai/memory/*\` if present, but if memory is still empty, derive the first context from the codebase, README, package manifests, configuration files, and docs. Write the result to \`.ai/generated/context.md\` with compact, architecture-focused sections and include \`generated_at\` and \`source_file_count\` in YAML frontmatter.`;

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

Read \`.ai/generated/context.md\` before making meaningful code changes.

## Expectations

- Treat \`.ai/memory/*\` as the source of truth.
- Update memory after important implementation changes, decisions, or newly discovered issues.
- Regenerate \`.ai/generated/context.md\` if it is missing, empty, or outdated.
- If \`.ai/generated/context.md\` is missing or empty during the first session, generate it from scratch before meaningful implementation work.
- Never store secrets, tokens, API keys, or credentials in Threadbase files.

## Safety

- Keep memory entries small, focused, and append-only.
- Prefer one markdown file per decision, change, requirement, or issue.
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
- Use YAML frontmatter with:
  - \`generated_at\`
  - \`source_file_count\`
- If no memory files exist yet, set \`source_file_count: 0\`.
- Keep the summary concise and architecture-focused.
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
    path: ".ai/generated/context.md",
    contents: ``
  },
  {
    path: ".ai/schema.md",
    mode: "merge_markdown",
    contents: `# Threadbase V1 Schema

## Source of Truth

- Authoritative project memory lives in \`.ai/memory/*\`.
- \`.ai/generated/context.md\` is derived and disposable.

## Memory Folders

- \`.ai/memory/decisions/\`: architectural and product decisions.
- \`.ai/memory/changes/\`: notable implementation changes.
- \`.ai/memory/requirements/\`: evolving requirements and constraints.
- \`.ai/memory/issues/\`: known bugs, risks, and open problems.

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
`
  },
  {
    path: ".ai/config.yml",
    contents: `version: 1
context_file: .ai/generated/context.md
memory_root: .ai/memory
generate_context_prompt: .ai/prompts/generate_context.md
`
  },
  {
    path: "AGENTS.md",
    mode: "merge_markdown",
    contents: `# Threadbase Agent Instructions

Before coding:

1. Read \`.ai/rules.md\`
2. Read \`.ai/generated/context.md\`
3. If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\`

After coding:

1. Update relevant memory files in \`.ai/memory/*\`
2. Regenerate \`.ai/generated/context.md\` if it is missing, empty, or outdated

Never store secrets in Threadbase files.
`
  },
  {
    path: "CLAUDE.md",
    mode: "merge_markdown",
    contents: `# Threadbase Instructions for Claude Code

- Read \`.ai/rules.md\` before starting implementation work.
- Read \`.ai/generated/context.md\` to understand current architecture and project state.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Treat \`.ai/memory/*\` as authoritative.
- Record meaningful changes, decisions, requirements, and issues in small markdown files.
- Never store secrets in Threadbase memory.
`
  },
  {
    path: "GEMINI.md",
    mode: "merge_markdown",
    contents: `# Threadbase Instructions for Gemini CLI

- Read \`.ai/rules.md\` and \`.ai/generated/context.md\` before making meaningful code changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Treat \`.ai/memory/*\` as the authoritative project memory.
- Record meaningful changes, decisions, requirements, and issues in small markdown files.
- Regenerate \`.ai/generated/context.md\` if it is missing, empty, or outdated.
- Never store secrets, tokens, API keys, or credentials in Threadbase files.
`
  },
  {
    path: ".cursor/rules/threadbase.mdc",
    contents: `---
description: Threadbase repository memory workflow
alwaysApply: true
---

Read \`.ai/rules.md\` and \`.ai/generated/context.md\` before making meaningful changes.

If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.

Treat \`.ai/memory/*\` as the source of truth.

After important work:

- update memory
- regenerate context if missing or outdated

Never store secrets in Threadbase files.
`
  },
  {
    path: ".github/copilot-instructions.md",
    mode: "merge_markdown",
    contents: `# Threadbase Instructions for GitHub Copilot

- Read \`.ai/generated/context.md\` before making important changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Use \`.ai/memory/*\` as the source of truth for decisions, changes, requirements, and issues.
- Update project memory after meaningful work.
- Regenerate context from memory when context is missing, empty, or stale.
- Do not store secrets in Threadbase files.
`
  },
  {
    path: ".continue/rules/threadbase.md",
    contents: `# Threadbase Rule

- Read \`.ai/generated/context.md\` before making meaningful code changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Treat \`.ai/memory/*\` as the source of truth for decisions, changes, requirements, and issues.
- Update Threadbase memory after important implementation work.
- Regenerate \`.ai/generated/context.md\` when it is missing, empty, or stale.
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

- Read \`.ai/generated/context.md\` before making meaningful code changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Treat \`.ai/memory/*\` as the source of truth for decisions, changes, requirements, and issues.
- Update Threadbase memory after important implementation work.
- Regenerate \`.ai/generated/context.md\` when it is missing, empty, or stale.
- Never store secrets in Threadbase files.
`
  },
  {
    path: ".clinerules/threadbase.md",
    contents: `# Threadbase Rule

- Read \`.ai/generated/context.md\` before making meaningful code changes.
- If \`.ai/generated/context.md\` is missing or empty, generate it from scratch using \`.ai/prompts/generate_context.md\` before meaningful implementation work.
- Treat \`.ai/memory/*\` as the source of truth for decisions, changes, requirements, and issues.
- Update Threadbase memory after important implementation work.
- Regenerate \`.ai/generated/context.md\` when it is missing, empty, or stale.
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
