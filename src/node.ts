import type { SdkLibraryEntryPackage } from './library';

declare const require: (name: string) => any;

const fs = require('fs');
const path = require('path');

export interface WriteLibraryEntryOptions {
  overwrite?: boolean;
}

export interface WriteLibraryEntryResult {
  entryId: string;
  listFile: string;
  writtenFiles: string[];
}

export function writeLibraryEntry(
  libraryRoot: string,
  entry: SdkLibraryEntryPackage,
  options: WriteLibraryEntryOptions = {},
): WriteLibraryEntryResult {
  const root = path.resolve(libraryRoot);
  const writtenFiles: string[] = [];

  for (const file of entry.files) {
    const targetPath = resolveInside(root, file.path);
    if (!options.overwrite && fs.existsSync(targetPath)) {
      throw new Error(`File already exists: ${targetPath}`);
    }
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, file.content, 'utf8');
    writtenFiles.push(targetPath);
  }

  const listPath = resolveInside(root, entry.listFile);
  const list = readList(listPath);
  if (!list.includes(entry.listEntry)) {
    list.push(entry.listEntry);
    fs.mkdirSync(path.dirname(listPath), { recursive: true });
    fs.writeFileSync(listPath, `${JSON.stringify(list, null, 2)}\n`, 'utf8');
    writtenFiles.push(listPath);
  }

  return {
    entryId: entry.entryId,
    listFile: listPath,
    writtenFiles,
  };
}

function readList(listPath: string): string[] {
  if (!fs.existsSync(listPath)) return [];

  const raw = fs.readFileSync(listPath, 'utf8');
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed) || parsed.some(entry => typeof entry !== 'string')) {
    throw new Error(`List file must be a JSON array of strings: ${listPath}`);
  }
  return parsed;
}

function resolveInside(root: string, relativePath: string) {
  const targetPath = path.resolve(root, relativePath);
  const rootWithSeparator = root.endsWith(path.sep) ? root : `${root}${path.sep}`;
  if (targetPath !== root && !targetPath.startsWith(rootWithSeparator)) {
    throw new Error(`Path escapes library root: ${relativePath}`);
  }
  return targetPath;
}
