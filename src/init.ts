import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  localIgnoreEntries,
  managedTemplates,
  memoryDirectories,
  type ManagedTemplate
} from "./templates.js";

export type InitResult = {
  created: string[];
  merged: string[];
  overwritten: string[];
  skipped: string[];
  directoriesEnsured: string[];
  gitignoreCreated: boolean;
  gitignoreUpdated: boolean;
  gitignoreEntriesAdded: string[];
};

type InitOptions = {
  cwd: string;
  force: boolean;
  local: boolean;
};

export async function runInit(options: InitOptions): Promise<InitResult> {
  const directoriesEnsured = [
    ".ai",
    ".ai/prompts",
    ".ai/generated",
    ".ai/memory",
    ".continue",
    ".continue/rules",
    ".cursor",
    ".cursor/rules",
    ".github",
    ".windsurf",
    ".windsurf/rules",
    ".clinerules",
    ...memoryDirectories
  ];

  for (const relativeDir of directoriesEnsured) {
    await mkdir(path.join(options.cwd, relativeDir), { recursive: true });
  }

  const result: InitResult = {
    created: [],
    merged: [],
    overwritten: [],
    skipped: [],
    directoriesEnsured,
    gitignoreCreated: false,
    gitignoreUpdated: false,
    gitignoreEntriesAdded: []
  };

  for (const template of managedTemplates) {
    const targetPath = path.join(options.cwd, template.path);
    const existingContents = await tryReadFile(targetPath);
    const materialized = materializeTemplate(template, existingContents, options.force);

    if (materialized.action === "skip") {
      result.skipped.push(template.path);
      continue;
    }

    await writeFile(targetPath, materialized.contents, "utf8");

    if (materialized.action === "create") {
      result.created.push(template.path);
    } else if (materialized.action === "merge") {
      result.merged.push(template.path);
    } else {
      result.overwritten.push(template.path);
    }
  }

  if (options.local) {
    const gitignoreUpdate = await ensureLocalGitignore(options.cwd);
    result.gitignoreCreated = gitignoreUpdate.created;
    result.gitignoreUpdated = gitignoreUpdate.updated;
    result.gitignoreEntriesAdded = gitignoreUpdate.entriesAdded;
  }

  return result;
}

type MaterializedTemplate =
  | { action: "create"; contents: string }
  | { action: "merge"; contents: string }
  | { action: "overwrite"; contents: string }
  | { action: "skip" };

function materializeTemplate(
  template: ManagedTemplate,
  existingContents: string | null,
  force: boolean
): MaterializedTemplate {
  if (template.mode === "merge_markdown") {
    return materializeMarkdownTemplate(template, existingContents, force);
  }

  if (existingContents === null) {
    return {
      action: "create",
      contents: template.contents
    };
  }

  if (!force) {
    return { action: "skip" };
  }

  return {
    action: "overwrite",
    contents: template.contents
  };
}

function materializeMarkdownTemplate(
  template: ManagedTemplate,
  existingContents: string | null,
  force: boolean
): MaterializedTemplate {
  const block = buildManagedMarkdownBlock(template);
  const marker = getManagedMarkdownMarker(template.path);

  if (existingContents === null) {
    return {
      action: "create",
      contents: block
    };
  }

  if (hasManagedMarkdownBlock(existingContents, marker)) {
    if (!force) {
      return { action: "skip" };
    }

    return {
      action: "overwrite",
      contents: replaceManagedMarkdownBlock(existingContents, marker, block)
    };
  }

  if (containsLegacyManagedContents(existingContents, template.contents)) {
    if (!force) {
      return { action: "skip" };
    }

    return {
      action: "overwrite",
      contents: replaceLegacyManagedContents(existingContents, template.contents, block)
    };
  }

  return {
    action: "merge",
    contents: appendMarkdownBlock(existingContents, block)
  };
}

type GitignoreUpdateResult = {
  created: boolean;
  updated: boolean;
  entriesAdded: string[];
};

async function ensureLocalGitignore(cwd: string): Promise<GitignoreUpdateResult> {
  const gitignorePath = path.join(cwd, ".gitignore");
  const existingContents = await tryReadFile(gitignorePath);
  const normalized = existingContents ?? "";
  const entriesAdded = localIgnoreEntries.filter(
    (entry) => !hasGitignoreEntry(normalized, entry)
  );

  if (existingContents === null) {
    await writeFile(gitignorePath, buildLocalGitignoreBlock(localIgnoreEntries), "utf8");
    return {
      created: true,
      updated: true,
      entriesAdded: [...localIgnoreEntries]
    };
  }

  if (entriesAdded.length === 0) {
    return {
      created: false,
      updated: false,
      entriesAdded: []
    };
  }

  const prefix = normalized.endsWith("\n") || normalized.length === 0 ? normalized : `${normalized}\n`;
  const block = buildLocalGitignoreBlock(entriesAdded);

  await writeFile(gitignorePath, `${prefix}${block}`, "utf8");

  return {
    created: false,
    updated: true,
    entriesAdded
  };
}

function hasGitignoreEntry(contents: string, entry: string): boolean {
  const lines = contents.split(/\r?\n/).map((line) => line.trim());
  return lines.includes(entry);
}

function buildLocalGitignoreBlock(entries: string[]): string {
  return [
    "# Threadbase local mode",
    ...entries,
    ""
  ].join("\n");
}

function buildManagedMarkdownBlock(template: ManagedTemplate): string {
  const marker = getManagedMarkdownMarker(template.path);
  return [
    marker.start,
    template.contents.trim(),
    marker.end,
    ""
  ].join("\n");
}

function getManagedMarkdownMarker(templatePath: string): { start: string; end: string } {
  return {
    start: `<!-- threadbase:start ${templatePath} -->`,
    end: `<!-- threadbase:end ${templatePath} -->`
  };
}

function hasManagedMarkdownBlock(
  contents: string,
  marker: { start: string; end: string }
): boolean {
  return contents.includes(marker.start) && contents.includes(marker.end);
}

function replaceManagedMarkdownBlock(
  contents: string,
  marker: { start: string; end: string },
  block: string
): string {
  const escapedStart = escapeForRegExp(marker.start);
  const escapedEnd = escapeForRegExp(marker.end);
  const pattern = new RegExp(`${escapedStart}[\\s\\S]*?${escapedEnd}\\n?`, "m");
  return contents.replace(pattern, block);
}

function containsLegacyManagedContents(contents: string, legacyContents: string): boolean {
  return contents.includes(legacyContents.trim());
}

function replaceLegacyManagedContents(
  contents: string,
  legacyContents: string,
  block: string
): string {
  return contents.replace(legacyContents.trim(), block.trim());
}

function appendMarkdownBlock(contents: string, block: string): string {
  const prefix = contents.endsWith("\n") ? contents : `${contents}\n`;
  return `${prefix}\n${block}`;
}

function escapeForRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function tryReadFile(filePath: string): Promise<string | null> {
  try {
    return await readFile(filePath, "utf8");
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      return null;
    }

    throw error;
  }
}
