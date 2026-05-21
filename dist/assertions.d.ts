import type { AddonInterfaceLocaleDefinition, GameAchievementDefinition, GameItemDefinition, ModPermission, UserSettings } from './contracts';
export declare function assertModPermission(value: unknown): asserts value is ModPermission;
export declare function assertGameItemDefinition(value: unknown): asserts value is GameItemDefinition;
export declare function assertGameAchievementDefinition(value: unknown): asserts value is GameAchievementDefinition;
export declare function assertInterfaceLocaleDefinition(value: unknown): asserts value is AddonInterfaceLocaleDefinition;
export declare function assertUserSettingOverride<K extends keyof UserSettings>(key: K, value: unknown): asserts value is UserSettings[K];
