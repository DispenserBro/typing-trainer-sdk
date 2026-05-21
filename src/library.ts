import {
  ADDON_MANIFEST_TYPE,
  ADDON_MANIFEST_VERSION,
  EXTENSION_SOURCE_MANIFEST_TYPE,
  EXTENSION_SOURCE_MANIFEST_VERSION,
  MOD_MANIFEST_TYPE,
  THEME_MANIFEST_TYPE,
  THEME_MANIFEST_VERSION,
  type AddonManifest,
  type ExtensionSourceManifest,
  type ModManifest,
  type ThemeManifest,
  hasThemeStyleContent,
  isModPermission,
} from './contracts';

export type ExtensionLibraryKind = 'addons' | 'mods' | 'themes';

export interface SdkVirtualFile {
  path: string;
  content: string;
}

export interface SdkPackageValidationIssue {
  path?: string;
  message: string;
}

export interface SdkPackageValidationResult {
  ok: boolean;
  issues: SdkPackageValidationIssue[];
}

export interface SdkAddonPackageInput {
  entryId?: string;
  manifest: AddonManifest;
  readmeMarkdown?: string;
  cardMarkdown?: string;
}

export interface SdkModPackageInput {
  entryId?: string;
  manifest: ModManifest;
  entrySource: string;
  readmeMarkdown?: string;
  cardMarkdown?: string;
  files?: SdkVirtualFile[];
}

export interface SdkThemePackageInput {
  entryId?: string;
  manifest: ThemeManifest;
  readmeMarkdown?: string;
  cardMarkdown?: string;
  files?: SdkVirtualFile[];
}

export interface SdkExtensionSourcePackageInput {
  manifest: Omit<ExtensionSourceManifest, 'manifestVersion' | 'type' | 'lists'> & {
    manifestVersion?: number;
    type?: typeof EXTENSION_SOURCE_MANIFEST_TYPE;
    lists?: Partial<Record<ExtensionLibraryKind, string>>;
  };
  sourceCardMarkdown?: string;
  addons?: SdkAddonPackageInput[];
  mods?: SdkModPackageInput[];
  themes?: SdkThemePackageInput[];
}

export interface SdkExtensionSourcePackage {
  manifest: ExtensionSourceManifest;
  files: SdkVirtualFile[];
}

export interface SdkLibraryEntryPackage {
  kind: ExtensionLibraryKind;
  entryId: string;
  listFile: 'addons.json' | 'mods.json' | 'themes.json';
  listEntry: string;
  files: SdkVirtualFile[];
}

export function createAddonLibraryEntry(input: SdkAddonPackageInput): SdkLibraryEntryPackage {
  const entryId = resolveEntryId(input.entryId, input.manifest.id);
  return {
    kind: 'addons',
    entryId,
    listFile: 'addons.json',
    listEntry: entryId,
    files: createAddonPackage({ ...input, entryId }),
  };
}

export function createModLibraryEntry(input: SdkModPackageInput): SdkLibraryEntryPackage {
  const entryId = resolveEntryId(input.entryId, input.manifest.id);
  return {
    kind: 'mods',
    entryId,
    listFile: 'mods.json',
    listEntry: entryId,
    files: createModPackage({ ...input, entryId }),
  };
}

export function createThemeLibraryEntry(input: SdkThemePackageInput): SdkLibraryEntryPackage {
  const entryId = resolveEntryId(input.entryId, input.manifest.id);
  return {
    kind: 'themes',
    entryId,
    listFile: 'themes.json',
    listEntry: entryId,
    files: createThemePackage({ ...input, entryId }),
  };
}

export function createAddonPackage(input: SdkAddonPackageInput): SdkVirtualFile[] {
  const entryId = resolveEntryId(input.entryId, input.manifest.id);
  const manifest = normalizeAddonManifest(input.manifest);
  const files: SdkVirtualFile[] = [
    jsonFile(`${entryId}/manifest.json`, manifest),
  ];
  pushMarkdownFiles(files, entryId, input);
  return sortVirtualFiles(files);
}

export function createModPackage(input: SdkModPackageInput): SdkVirtualFile[] {
  const entryId = resolveEntryId(input.entryId, input.manifest.id);
  const entryPath = normalizeRelativePath(input.manifest.entry || 'index.js');
  const extraFiles = normalizeVirtualFiles(input.files ?? []);
  const manifest = normalizeModManifest({
    ...input.manifest,
    entry: entryPath,
    files: normalizeModPackageFiles([entryPath, ...extraFiles.map(file => file.path), ...(input.manifest.files ?? [])]),
  });
  const files: SdkVirtualFile[] = [
    jsonFile(`${entryId}/manifest.json`, manifest),
    textFile(`${entryId}/${entryPath}`, input.entrySource),
    ...extraFiles.map(file => textFile(`${entryId}/${file.path}`, file.content)),
  ];
  pushMarkdownFiles(files, entryId, input);
  return sortVirtualFiles(dedupeVirtualFiles(files));
}

export function createThemePackage(input: SdkThemePackageInput): SdkVirtualFile[] {
  const entryId = resolveEntryId(input.entryId, input.manifest.id);
  const manifest = normalizeThemeManifest(input.manifest);
  const files: SdkVirtualFile[] = [
    jsonFile(`${entryId}/manifest.json`, manifest),
    ...normalizeVirtualFiles(input.files ?? []).map(file => textFile(`${entryId}/${file.path}`, file.content)),
  ];
  pushMarkdownFiles(files, entryId, input);
  return sortVirtualFiles(dedupeVirtualFiles(files));
}

export function createExtensionSourcePackage(input: SdkExtensionSourcePackageInput): SdkExtensionSourcePackage {
  const addons = input.addons ?? [];
  const mods = input.mods ?? [];
  const themes = input.themes ?? [];
  const lists = {
    ...(addons.length > 0 ? { addons: input.manifest.lists?.addons ?? 'addons.json' } : {}),
    ...(mods.length > 0 ? { mods: input.manifest.lists?.mods ?? 'mods.json' } : {}),
    ...(themes.length > 0 ? { themes: input.manifest.lists?.themes ?? 'themes.json' } : {}),
  };
  const manifest: ExtensionSourceManifest = {
    manifestVersion: input.manifest.manifestVersion ?? EXTENSION_SOURCE_MANIFEST_VERSION,
    id: input.manifest.id,
    name: input.manifest.name,
    version: input.manifest.version,
    icon: input.manifest.icon,
    type: EXTENSION_SOURCE_MANIFEST_TYPE,
    description: input.manifest.description,
    author: input.manifest.author,
    basePath: input.manifest.basePath,
    lists,
    cards: input.sourceCardMarkdown ? { source: 'source-card.md', ...input.manifest.cards } : input.manifest.cards,
  };
  const files: SdkVirtualFile[] = [
    jsonFile('manifest.json', manifest),
    ...listFiles('addons', manifest.lists.addons, addons),
    ...listFiles('mods', manifest.lists.mods, mods),
    ...listFiles('themes', manifest.lists.themes, themes),
    ...addons.flatMap(createAddonPackage),
    ...mods.flatMap(createModPackage),
    ...themes.flatMap(createThemePackage),
  ];
  if (input.sourceCardMarkdown) files.push(textFile('source-card.md', input.sourceCardMarkdown));
  return {
    manifest,
    files: sortVirtualFiles(dedupeVirtualFiles(files)),
  };
}

export function validateExtensionSourcePackage(pkg: SdkExtensionSourcePackage): SdkPackageValidationResult {
  const issues: SdkPackageValidationIssue[] = [];
  const files = new Map(pkg.files.map(file => [normalizeRelativePath(file.path), file.content]));

  requireFile(files, 'manifest.json', issues);
  for (const [kind, listRef] of Object.entries(pkg.manifest.lists) as Array<[ExtensionLibraryKind, string | undefined]>) {
    if (!listRef) continue;
    const listPath = normalizeRelativePath(listRef);
    const listContent = files.get(listPath);
    if (listContent === undefined) {
      issues.push({ path: listPath, message: `${kind} list is declared but missing.` });
      continue;
    }

    const entries = parsePackageList(listPath, listContent, issues);
    for (const entryId of entries) {
      const manifestPath = `${entryId}/manifest.json`;
      const manifestContent = files.get(manifestPath);
      if (manifestContent === undefined) {
        issues.push({ path: manifestPath, message: `${kind} entry manifest is missing.` });
        continue;
      }
      validateEntryManifest(kind, entryId, manifestContent, files, issues);
    }
  }

  for (const file of pkg.files) {
    const normalizedPath = normalizeRelativePath(file.path);
    if (normalizedPath !== file.path) {
      issues.push({ path: file.path, message: `File path should be normalized as "${normalizedPath}".` });
    }
  }

  return { ok: issues.length === 0, issues };
}

export function assertInstallableExtensionSourcePackage(pkg: SdkExtensionSourcePackage): asserts pkg is SdkExtensionSourcePackage {
  const result = validateExtensionSourcePackage(pkg);
  if (!result.ok) {
    throw new TypeError(result.issues.map(issue => issue.path ? `${issue.path}: ${issue.message}` : issue.message).join('\n'));
  }
}

export function serializeVirtualFiles(files: SdkVirtualFile[]): Record<string, string> {
  return Object.fromEntries(sortVirtualFiles(dedupeVirtualFiles(files)).map(file => [file.path, file.content]));
}

function normalizeAddonManifest(manifest: AddonManifest): AddonManifest {
  return {
    ...manifest,
    manifestVersion: manifest.manifestVersion ?? ADDON_MANIFEST_VERSION,
    type: ADDON_MANIFEST_TYPE,
  };
}

function normalizeModManifest(manifest: ModManifest): ModManifest {
  return {
    ...manifest,
    type: MOD_MANIFEST_TYPE,
    permissions: manifest.permissions.filter(isModPermission),
  };
}

function normalizeThemeManifest(manifest: ThemeManifest): ThemeManifest {
  return {
    ...manifest,
    manifestVersion: manifest.manifestVersion ?? THEME_MANIFEST_VERSION,
    type: THEME_MANIFEST_TYPE,
  };
}

function listFiles(
  kind: ExtensionLibraryKind,
  listPath: string | undefined,
  entries: Array<{ entryId?: string; manifest: { id: string } }>,
) {
  if (!listPath || entries.length === 0) return [];
  return [jsonFile(listPath, entries.map(entry => resolveEntryId(entry.entryId, entry.manifest.id)))];
}

function pushMarkdownFiles(
  files: SdkVirtualFile[],
  entryId: string,
  input: { readmeMarkdown?: string; cardMarkdown?: string },
) {
  if (input.readmeMarkdown) files.push(textFile(`${entryId}/README.md`, input.readmeMarkdown));
  if (input.cardMarkdown) files.push(textFile(`${entryId}/card.md`, input.cardMarkdown));
}

function validateEntryManifest(
  kind: ExtensionLibraryKind,
  entryId: string,
  manifestContent: string,
  files: Map<string, string>,
  issues: SdkPackageValidationIssue[],
) {
  let manifest: unknown;
  try {
    manifest = JSON.parse(manifestContent);
  } catch {
    issues.push({ path: `${entryId}/manifest.json`, message: 'Manifest is not valid JSON.' });
    return;
  }
  if (!manifest || typeof manifest !== 'object') {
    issues.push({ path: `${entryId}/manifest.json`, message: 'Manifest is not an object.' });
    return;
  }

  const record = manifest as Record<string, unknown>;
  if (kind === 'addons' && record.type !== ADDON_MANIFEST_TYPE) {
    issues.push({ path: `${entryId}/manifest.json`, message: `Addon type must be "${ADDON_MANIFEST_TYPE}".` });
  }
  if (kind === 'mods') validateModEntry(entryId, record, files, issues);
  if (kind === 'themes') validateThemeEntry(entryId, record, issues);
}

function validateModEntry(
  entryId: string,
  manifest: Record<string, unknown>,
  files: Map<string, string>,
  issues: SdkPackageValidationIssue[],
) {
  if (manifest.type !== MOD_MANIFEST_TYPE) {
    issues.push({ path: `${entryId}/manifest.json`, message: `Mod type must be "${MOD_MANIFEST_TYPE}".` });
  }
  const entry = typeof manifest.entry === 'string' ? normalizeRelativePath(manifest.entry) : '';
  if (!entry) {
    issues.push({ path: `${entryId}/manifest.json`, message: 'Mod entry must be a safe relative path.' });
    return;
  }
  const entryPath = `${entryId}/${entry}`;
  const entrySource = files.get(entryPath);
  if (entrySource === undefined) {
    issues.push({ path: entryPath, message: 'Mod entry file is missing.' });
  } else if (hasRuntimeSdkImport(entrySource)) {
    issues.push({
      path: entryPath,
      message: 'Mod runtime entry must not import @typing-trainer/sdk; compile SDK usage away before publishing.',
    });
  }
  if (!Array.isArray(manifest.files) || !manifest.files.includes(entry)) {
    issues.push({ path: `${entryId}/manifest.json`, message: `Mod manifest.files must include "${entry}".` });
  }
}

function validateThemeEntry(
  entryId: string,
  manifest: Record<string, unknown>,
  issues: SdkPackageValidationIssue[],
) {
  if (manifest.type !== THEME_MANIFEST_TYPE) {
    issues.push({ path: `${entryId}/manifest.json`, message: `Theme type must be "${THEME_MANIFEST_TYPE}".` });
  }
  if (!manifest.style || typeof manifest.style !== 'object' || !hasThemeStyleContent(manifest.style)) {
    issues.push({ path: `${entryId}/manifest.json`, message: 'Theme style must contain colors, css, scss, classes or attributes.' });
  }
}

function parsePackageList(path: string, content: string, issues: SdkPackageValidationIssue[]) {
  try {
    const parsed = JSON.parse(content);
    if (!Array.isArray(parsed) || parsed.some(entry => typeof entry !== 'string' || !normalizeRelativePath(entry))) {
      issues.push({ path, message: 'Package list must be a JSON array of safe relative entry ids.' });
      return [];
    }
    return parsed.map(normalizeRelativePath);
  } catch {
    issues.push({ path, message: 'Package list is not valid JSON.' });
    return [];
  }
}

function requireFile(files: Map<string, string>, path: string, issues: SdkPackageValidationIssue[]) {
  if (!files.has(path)) issues.push({ path, message: 'Required file is missing.' });
}

function jsonFile(filePath: string, value: unknown): SdkVirtualFile {
  return textFile(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

function textFile(filePath: string, content: string): SdkVirtualFile {
  return { path: normalizeRelativePath(filePath), content };
}

function normalizeVirtualFiles(files: SdkVirtualFile[]) {
  return files.map(file => textFile(file.path, file.content));
}

function dedupeVirtualFiles(files: SdkVirtualFile[]) {
  const map = new Map<string, SdkVirtualFile>();
  for (const file of files) map.set(file.path, file);
  return [...map.values()];
}

function sortVirtualFiles(files: SdkVirtualFile[]) {
  return [...files].sort((left, right) => left.path.localeCompare(right.path));
}

function normalizeModPackageFiles(files: string[]) {
  return [...new Set(files.map(normalizeRelativePath).filter(Boolean))];
}

function resolveEntryId(entryId: string | undefined, manifestId: string) {
  return normalizeRelativePath(entryId || manifestId);
}

function normalizeRelativePath(value: string) {
  return value
    .replace(/\\/g, '/')
    .split('/')
    .map(part => part.trim())
    .filter(part => part && part !== '.' && part !== '..')
    .join('/');
}

function hasRuntimeSdkImport(source: string) {
  return /(?:require\s*\(\s*['"]@typing-trainer\/sdk(?:\/[^'"]*)?['"]\s*\)|from\s+['"]@typing-trainer\/sdk(?:\/[^'"]*)?['"]|import\s*\(\s*['"]@typing-trainer\/sdk(?:\/[^'"]*)?['"]\s*\))/.test(source);
}
