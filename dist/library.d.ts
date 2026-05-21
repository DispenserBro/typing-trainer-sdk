import { EXTENSION_SOURCE_MANIFEST_TYPE, type AddonManifest, type ExtensionSourceManifest, type ModManifest, type ThemeManifest } from './contracts';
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
export declare function createAddonLibraryEntry(input: SdkAddonPackageInput): SdkLibraryEntryPackage;
export declare function createModLibraryEntry(input: SdkModPackageInput): SdkLibraryEntryPackage;
export declare function createThemeLibraryEntry(input: SdkThemePackageInput): SdkLibraryEntryPackage;
export declare function createAddonPackage(input: SdkAddonPackageInput): SdkVirtualFile[];
export declare function createModPackage(input: SdkModPackageInput): SdkVirtualFile[];
export declare function createThemePackage(input: SdkThemePackageInput): SdkVirtualFile[];
export declare function createExtensionSourcePackage(input: SdkExtensionSourcePackageInput): SdkExtensionSourcePackage;
export declare function validateExtensionSourcePackage(pkg: SdkExtensionSourcePackage): SdkPackageValidationResult;
export declare function assertInstallableExtensionSourcePackage(pkg: SdkExtensionSourcePackage): asserts pkg is SdkExtensionSourcePackage;
export declare function serializeVirtualFiles(files: SdkVirtualFile[]): Record<string, string>;
