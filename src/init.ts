import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  localIgnoreEntries,
  managedTemplates,
  memoryDirectories
} from "./templates.js";

export type InitResult = {
  created: string[];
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

    if (existingContents !== null && !options.force) {
      result.skipped.push(template.path);
      continue;
    }

    await writeFile(targetPath, template.contents, "utf8");

    if (existingContents === null) {
      result.created.push(template.path);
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
