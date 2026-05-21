import type {
  AddonManifest,
  ExtensionSourceManifest,
  ModManifest,
  ThemeManifest,
} from './contracts';

export function defineAddonManifest<T extends AddonManifest>(manifest: T): T {
  return manifest;
}

export function defineModManifest<T extends ModManifest>(manifest: T): T {
  return manifest;
}

export function defineThemeManifest<T extends ThemeManifest>(manifest: T): T {
  return manifest;
}

export function defineExtensionSourceManifest<T extends ExtensionSourceManifest>(manifest: T): T {
  return manifest;
}

export function definePackageList<T extends readonly string[]>(entries: T): T {
  return entries;
}
