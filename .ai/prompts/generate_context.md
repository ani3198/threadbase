# Generate Threadbase Context

You are generating `.ai/generated/context.md` for this repository.

## Goal

Create a compact, information-dense project context that helps coding agents get oriented quickly.

## Inputs

Read all markdown files under:

- `.ai/memory/decisions/`
- `.ai/memory/changes/`
- `.ai/memory/requirements/`
- `.ai/memory/issues/`

Treat those files as the source of truth.

## Output Rules

- Write to `.ai/generated/context.md`.
- Use YAML frontmatter with:
  - `generated_at`
  - `source_file_count`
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

<!-- threadbase:start .ai/prompts/generate_context.md -->
# Generate Threadbase Context

You are generating `.ai/generated/context.md` for this repository.

## Goal

Create a compact, information-dense project context that helps coding agents get oriented quickly.

## Inputs

Read all markdown files under:

- `.ai/memory/decisions/`
- `.ai/memory/changes/`
- `.ai/memory/requirements/`
- `.ai/memory/issues/`

Treat those files as the source of truth.

If those memory folders are still empty, inspect the repository directly to create the first context from scratch.

Use sources such as:

- README files
- package manifests
- configuration files
- source code
- docs and design notes

## Output Rules

- Write to `.ai/generated/context.md`.
- Use YAML frontmatter with:
  - `generated_at`
  - `source_file_count`
- If no memory files exist yet, set `source_file_count: 0`.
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
<!-- threadbase:end .ai/prompts/generate_context.md -->
