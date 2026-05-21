import type {
  AddonInterfaceLocaleDefinition,
  GameAchievementDefinition,
  GameItemDefinition,
  ModPermission,
  UserSettings,
} from './contracts';
import {
  isModGameAchievementDefinition,
  isModGameItemDefinition,
  isModInterfaceLocaleDefinition,
  isModPermission,
  isModUserSettingKey,
  isModUserSettingValue,
} from './contracts';

export function assertModPermission(value: unknown): asserts value is ModPermission {
  if (!isModPermission(value)) {
    throw new TypeError(`Unsupported Mod API permission: ${String(value)}`);
  }
}

export function assertGameItemDefinition(value: unknown): asserts value is GameItemDefinition {
  if (!isModGameItemDefinition(value)) {
    throw new TypeError('Invalid Typing Trainer game item definition.');
  }
}

export function assertGameAchievementDefinition(value: unknown): asserts value is GameAchievementDefinition {
  if (!isModGameAchievementDefinition(value)) {
    throw new TypeError('Invalid Typing Trainer game achievement definition.');
  }
}

export function assertInterfaceLocaleDefinition(value: unknown): asserts value is AddonInterfaceLocaleDefinition {
  if (!isModInterfaceLocaleDefinition(value)) {
    throw new TypeError('Invalid Typing Trainer interface locale definition.');
  }
}

export function assertUserSettingOverride<K extends keyof UserSettings>(
  key: K,
  value: unknown,
): asserts value is UserSettings[K] {
  if (!isModUserSettingKey(key) || !isModUserSettingValue(key, value)) {
    throw new TypeError(`Invalid Typing Trainer setting override: ${String(key)}`);
  }
}
