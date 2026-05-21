"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAddonLibraryEntry = createAddonLibraryEntry;
exports.createModLibraryEntry = createModLibraryEntry;
exports.createThemeLibraryEntry = createThemeLibraryEntry;
exports.createAddonPackage = createAddonPackage;
exports.createModPackage = createModPackage;
exports.createThemePackage = createThemePackage;
exports.createExtensionSourcePackage = createExtensionSourcePackage;
exports.validateExtensionSourcePackage = validateExtensionSourcePackage;
exports.assertInstallableExtensionSourcePackage = assertInstallableExtensionSourcePackage;
exports.serializeVirtualFiles = serializeVirtualFiles;
const contracts_1 = require("./contracts");
function createAddonLibraryEntry(input) {
    const entryId = resolveEntryId(input.entryId, input.manifest.id);
    return {
        kind: 'addons',
        entryId,
        listFile: 'addons.json',
        listEntry: entryId,
        files: createAddonPackage({ ...input, entryId }),
    };
}
function createModLibraryEntry(input) {
    const entryId = resolveEntryId(input.entryId, input.manifest.id);
    return {
        kind: 'mods',
        entryId,
        listFile: 'mods.json',
        listEntry: entryId,
        files: createModPackage({ ...input, entryId }),
    };
}
function createThemeLibraryEntry(input) {
    const entryId = resolveEntryId(input.entryId, input.manifest.id);
    return {
        kind: 'themes',
        entryId,
        listFile: 'themes.json',
        listEntry: entryId,
        files: createThemePackage({ ...input, entryId }),
    };
}
function createAddonPackage(input) {
    const entryId = resolveEntryId(input.entryId, input.manifest.id);
    const manifest = normalizeAddonManifest(input.manifest);
    const files = [
        jsonFile(`${entryId}/manifest.json`, manifest),
    ];
    pushMarkdownFiles(files, entryId, input);
    return sortVirtualFiles(files);
}
function createModPackage(input) {
    const entryId = resolveEntryId(input.entryId, input.manifest.id);
    const entryPath = normalizeRelativePath(input.manifest.entry || 'index.js');
    const extraFiles = normalizeVirtualFiles(input.files ?? []);
    const manifest = normalizeModManifest({
        ...input.manifest,
        entry: entryPath,
        files: normalizeModPackageFiles([entryPath, ...extraFiles.map(file => file.path), ...(input.manifest.files ?? [])]),
    });
    const files = [
        jsonFile(`${entryId}/manifest.json`, manifest),
        textFile(`${entryId}/${entryPath}`, input.entrySource),
        ...extraFiles.map(file => textFile(`${entryId}/${file.path}`, file.content)),
    ];
    pushMarkdownFiles(files, entryId, input);
    return sortVirtualFiles(dedupeVirtualFiles(files));
}
function createThemePackage(input) {
    const entryId = resolveEntryId(input.entryId, input.manifest.id);
    const manifest = normalizeThemeManifest(input.manifest);
    const files = [
        jsonFile(`${entryId}/manifest.json`, manifest),
        ...normalizeVirtualFiles(input.files ?? []).map(file => textFile(`${entryId}/${file.path}`, file.content)),
    ];
    pushMarkdownFiles(files, entryId, input);
    return sortVirtualFiles(dedupeVirtualFiles(files));
}
function createExtensionSourcePackage(input) {
    const addons = input.addons ?? [];
    const mods = input.mods ?? [];
    const themes = input.themes ?? [];
    const lists = {
        ...(addons.length > 0 ? { addons: input.manifest.lists?.addons ?? 'addons.json' } : {}),
        ...(mods.length > 0 ? { mods: input.manifest.lists?.mods ?? 'mods.json' } : {}),
        ...(themes.length > 0 ? { themes: input.manifest.lists?.themes ?? 'themes.json' } : {}),
    };
    const manifest = {
        manifestVersion: input.manifest.manifestVersion ?? contracts_1.EXTENSION_SOURCE_MANIFEST_VERSION,
        id: input.manifest.id,
        name: input.manifest.name,
        version: input.manifest.version,
        icon: input.manifest.icon,
        type: contracts_1.EXTENSION_SOURCE_MANIFEST_TYPE,
        description: input.manifest.description,
        author: input.manifest.author,
        basePath: input.manifest.basePath,
        lists,
        cards: input.sourceCardMarkdown ? { source: 'source-card.md', ...input.manifest.cards } : input.manifest.cards,
    };
    const files = [
        jsonFile('manifest.json', manifest),
        ...listFiles('addons', manifest.lists.addons, addons),
        ...listFiles('mods', manifest.lists.mods, mods),
        ...listFiles('themes', manifest.lists.themes, themes),
        ...addons.flatMap(createAddonPackage),
        ...mods.flatMap(createModPackage),
        ...themes.flatMap(createThemePackage),
    ];
    if (input.sourceCardMarkdown)
        files.push(textFile('source-card.md', input.sourceCardMarkdown));
    return {
        manifest,
        files: sortVirtualFiles(dedupeVirtualFiles(files)),
    };
}
function validateExtensionSourcePackage(pkg) {
    const issues = [];
    const files = new Map(pkg.files.map(file => [normalizeRelativePath(file.path), file.content]));
    requireFile(files, 'manifest.json', issues);
    for (const [kind, listRef] of Object.entries(pkg.manifest.lists)) {
        if (!listRef)
            continue;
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
function assertInstallableExtensionSourcePackage(pkg) {
    const result = validateExtensionSourcePackage(pkg);
    if (!result.ok) {
        throw new TypeError(result.issues.map(issue => issue.path ? `${issue.path}: ${issue.message}` : issue.message).join('\n'));
    }
}
function serializeVirtualFiles(files) {
    return Object.fromEntries(sortVirtualFiles(dedupeVirtualFiles(files)).map(file => [file.path, file.content]));
}
function normalizeAddonManifest(manifest) {
    return {
        ...manifest,
        manifestVersion: manifest.manifestVersion ?? contracts_1.ADDON_MANIFEST_VERSION,
        type: contracts_1.ADDON_MANIFEST_TYPE,
    };
}
function normalizeModManifest(manifest) {
    return {
        ...manifest,
        type: contracts_1.MOD_MANIFEST_TYPE,
        permissions: manifest.permissions.filter(contracts_1.isModPermission),
    };
}
function normalizeThemeManifest(manifest) {
    return {
        ...manifest,
        manifestVersion: manifest.manifestVersion ?? contracts_1.THEME_MANIFEST_VERSION,
        type: contracts_1.THEME_MANIFEST_TYPE,
    };
}
function listFiles(kind, listPath, entries) {
    if (!listPath || entries.length === 0)
        return [];
    return [jsonFile(listPath, entries.map(entry => resolveEntryId(entry.entryId, entry.manifest.id)))];
}
function pushMarkdownFiles(files, entryId, input) {
    if (input.readmeMarkdown)
        files.push(textFile(`${entryId}/README.md`, input.readmeMarkdown));
    if (input.cardMarkdown)
        files.push(textFile(`${entryId}/card.md`, input.cardMarkdown));
}
function validateEntryManifest(kind, entryId, manifestContent, files, issues) {
    let manifest;
    try {
        manifest = JSON.parse(manifestContent);
    }
    catch {
        issues.push({ path: `${entryId}/manifest.json`, message: 'Manifest is not valid JSON.' });
        return;
    }
    if (!manifest || typeof manifest !== 'object') {
        issues.push({ path: `${entryId}/manifest.json`, message: 'Manifest is not an object.' });
        return;
    }
    const record = manifest;
    if (kind === 'addons' && record.type !== contracts_1.ADDON_MANIFEST_TYPE) {
        issues.push({ path: `${entryId}/manifest.json`, message: `Addon type must be "${contracts_1.ADDON_MANIFEST_TYPE}".` });
    }
    if (kind === 'mods')
        validateModEntry(entryId, record, files, issues);
    if (kind === 'themes')
        validateThemeEntry(entryId, record, issues);
}
function validateModEntry(entryId, manifest, files, issues) {
    if (manifest.type !== contracts_1.MOD_MANIFEST_TYPE) {
        issues.push({ path: `${entryId}/manifest.json`, message: `Mod type must be "${contracts_1.MOD_MANIFEST_TYPE}".` });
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
    }
    else if (hasRuntimeSdkImport(entrySource)) {
        issues.push({
            path: entryPath,
            message: 'Mod runtime entry must not import @typing-trainer/sdk; compile SDK usage away before publishing.',
        });
    }
    if (!Array.isArray(manifest.files) || !manifest.files.includes(entry)) {
        issues.push({ path: `${entryId}/manifest.json`, message: `Mod manifest.files must include "${entry}".` });
    }
}
function validateThemeEntry(entryId, manifest, issues) {
    if (manifest.type !== contracts_1.THEME_MANIFEST_TYPE) {
        issues.push({ path: `${entryId}/manifest.json`, message: `Theme type must be "${contracts_1.THEME_MANIFEST_TYPE}".` });
    }
    if (!manifest.style || typeof manifest.style !== 'object' || !(0, contracts_1.hasThemeStyleContent)(manifest.style)) {
        issues.push({ path: `${entryId}/manifest.json`, message: 'Theme style must contain colors, css, scss, classes or attributes.' });
    }
}
function parsePackageList(path, content, issues) {
    try {
        const parsed = JSON.parse(content);
        if (!Array.isArray(parsed) || parsed.some(entry => typeof entry !== 'string' || !normalizeRelativePath(entry))) {
            issues.push({ path, message: 'Package list must be a JSON array of safe relative entry ids.' });
            return [];
        }
        return parsed.map(normalizeRelativePath);
    }
    catch {
        issues.push({ path, message: 'Package list is not valid JSON.' });
        return [];
    }
}
function requireFile(files, path, issues) {
    if (!files.has(path))
        issues.push({ path, message: 'Required file is missing.' });
}
function jsonFile(filePath, value) {
    return textFile(filePath, `${JSON.stringify(value, null, 2)}\n`);
}
function textFile(filePath, content) {
    return { path: normalizeRelativePath(filePath), content };
}
function normalizeVirtualFiles(files) {
    return files.map(file => textFile(file.path, file.content));
}
function dedupeVirtualFiles(files) {
    const map = new Map();
    for (const file of files)
        map.set(file.path, file);
    return [...map.values()];
}
function sortVirtualFiles(files) {
    return [...files].sort((left, right) => left.path.localeCompare(right.path));
}
function normalizeModPackageFiles(files) {
    return [...new Set(files.map(normalizeRelativePath).filter(Boolean))];
}
function resolveEntryId(entryId, manifestId) {
    return normalizeRelativePath(entryId || manifestId);
}
function normalizeRelativePath(value) {
    return value
        .replace(/\\/g, '/')
        .split('/')
        .map(part => part.trim())
        .filter(part => part && part !== '.' && part !== '..')
        .join('/');
}
function hasRuntimeSdkImport(source) {
    return /(?:require\s*\(\s*['"]@typing-trainer\/sdk(?:\/[^'"]*)?['"]\s*\)|from\s+['"]@typing-trainer\/sdk(?:\/[^'"]*)?['"]|import\s*\(\s*['"]@typing-trainer\/sdk(?:\/[^'"]*)?['"]\s*\))/.test(source);
}
//# sourceMappingURL=library.js.map