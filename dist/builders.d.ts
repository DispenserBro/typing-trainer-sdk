import type { AddonManifest, ExtensionSourceManifest, ModManifest, ThemeManifest } from './contracts';
export declare function defineAddonManifest<T extends AddonManifest>(manifest: T): T;
export declare function defineModManifest<T extends ModManifest>(manifest: T): T;
export declare function defineThemeManifest<T extends ThemeManifest>(manifest: T): T;
export declare function defineExtensionSourceManifest<T extends ExtensionSourceManifest>(manifest: T): T;
export declare function definePackageList<T extends readonly string[]>(entries: T): T;
