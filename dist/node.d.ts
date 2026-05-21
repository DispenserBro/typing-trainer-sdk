import type { SdkLibraryEntryPackage } from './library';
export interface WriteLibraryEntryOptions {
    overwrite?: boolean;
}
export interface WriteLibraryEntryResult {
    entryId: string;
    listFile: string;
    writtenFiles: string[];
}
export declare function writeLibraryEntry(libraryRoot: string, entry: SdkLibraryEntryPackage, options?: WriteLibraryEntryOptions): WriteLibraryEntryResult;
