"use strict";
/* Public Typing Trainer SDK contracts.
   This file is intentionally self-contained: extension authors should not need
   the application source tree to type or validate addon/mod/theme packages. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MOD_USER_SETTING_KEYS = exports.MOD_MODE_GROUPS = exports.MOD_PANEL_LOCATIONS = exports.MOD_RULE_IDS = exports.MOD_EVENT_NAMES = exports.MOD_PERMISSIONS = exports.EXTENSION_CATALOG_DUPLICATE_RECOMMENDATION_REASONS = exports.EXTENSION_SOURCE_SYNC_STATUSES = exports.EXTENSION_CATALOG_ISSUE_FALLBACKS = exports.EXTENSION_CATALOG_ISSUE_SEVERITIES = exports.EXTENSION_CATALOG_ISSUE_STAGES = exports.EXTENSION_CATALOG_INSTALL_SUPPORTS = exports.EXTENSION_CATALOG_ENTRY_STATUSES = exports.EXTENSION_CATALOG_KINDS = exports.EXTENSION_SOURCE_TYPES = exports.EXTENSION_SOURCE_MANIFEST_TYPE = exports.EXTENSION_SOURCE_MANIFEST_VERSION = exports.THEME_MANIFEST_TYPE = exports.THEME_MANIFEST_VERSION = exports.MOD_MANIFEST_TYPE = exports.ADDON_MANIFEST_TYPE = exports.ADDON_MANIFEST_VERSION = void 0;
exports.isExtensionCatalogKind = isExtensionCatalogKind;
exports.isExtensionSourceType = isExtensionSourceType;
exports.isExtensionCatalogEntryStatus = isExtensionCatalogEntryStatus;
exports.isExtensionCatalogInstallSupport = isExtensionCatalogInstallSupport;
exports.isExtensionCatalogIssueStage = isExtensionCatalogIssueStage;
exports.isExtensionCatalogIssueSeverity = isExtensionCatalogIssueSeverity;
exports.isExtensionCatalogIssueFallback = isExtensionCatalogIssueFallback;
exports.isExtensionSourceSyncStatus = isExtensionSourceSyncStatus;
exports.isExtensionCatalogDuplicateRecommendationReason = isExtensionCatalogDuplicateRecommendationReason;
exports.isModPermission = isModPermission;
exports.normalizeModPermissions = normalizeModPermissions;
exports.isModEventName = isModEventName;
exports.isModRuleId = isModRuleId;
exports.isModRuleValue = isModRuleValue;
exports.isModPanelLocation = isModPanelLocation;
exports.isModPanel = isModPanel;
exports.isModModeDefinition = isModModeDefinition;
exports.isModUserSettingKey = isModUserSettingKey;
exports.isModUserSettingValue = isModUserSettingValue;
exports.normalizeModWords = normalizeModWords;
exports.isModLesson = isModLesson;
exports.normalizeModLessons = normalizeModLessons;
exports.isModInterfaceLocaleDefinition = isModInterfaceLocaleDefinition;
exports.isModGameAchievementDefinition = isModGameAchievementDefinition;
exports.isModGameItemDefinition = isModGameItemDefinition;
exports.normalizeThemeOptionalString = normalizeThemeOptionalString;
exports.normalizeThemeStringArray = normalizeThemeStringArray;
exports.normalizeThemeStringRecord = normalizeThemeStringRecord;
exports.normalizeThemeColors = normalizeThemeColors;
exports.hasThemeStyleContent = hasThemeStyleContent;
exports.isExtensionCatalogEntryBlocked = isExtensionCatalogEntryBlocked;
exports.canInstallExtensionCatalogEntry = canInstallExtensionCatalogEntry;
exports.getExtensionCatalogEntryBlockReason = getExtensionCatalogEntryBlockReason;
exports.hasExtensionCatalogAttention = hasExtensionCatalogAttention;
exports.ADDON_MANIFEST_VERSION = 1;
exports.ADDON_MANIFEST_TYPE = 'content';
exports.MOD_MANIFEST_TYPE = 'mod';
exports.THEME_MANIFEST_VERSION = 1;
exports.THEME_MANIFEST_TYPE = 'theme';
exports.EXTENSION_SOURCE_MANIFEST_VERSION = 1;
exports.EXTENSION_SOURCE_MANIFEST_TYPE = 'extension-source';
exports.EXTENSION_SOURCE_TYPES = ['local', 'url', 'github'];
exports.EXTENSION_CATALOG_KINDS = ['addons', 'mods', 'themes'];
exports.EXTENSION_CATALOG_ENTRY_STATUSES = [
    'available',
    'installed',
    'update-available',
    'source-disabled',
    'source-error',
    'incompatible',
    'invalid',
];
exports.EXTENSION_CATALOG_INSTALL_SUPPORTS = ['direct', 'manual'];
exports.EXTENSION_CATALOG_ISSUE_STAGES = ['manifest', 'list', 'card', 'package'];
exports.EXTENSION_CATALOG_ISSUE_SEVERITIES = ['warning', 'error'];
exports.EXTENSION_CATALOG_ISSUE_FALLBACKS = [
    'stale-cache',
    'skipped-card',
    'manual-only',
    'blocked-install',
];
exports.EXTENSION_SOURCE_SYNC_STATUSES = ['never', 'ready', 'error'];
exports.EXTENSION_CATALOG_DUPLICATE_RECOMMENDATION_REASONS = [
    'newer-available',
    'newest-blocked',
];
exports.MOD_PERMISSIONS = [
    'sections',
    'settings',
    'items',
    'achievements',
    'rules',
    'ui',
    'events',
    'words',
    'lessons',
    'i18n',
    'modes',
];
exports.MOD_EVENT_NAMES = [
    'sessionStart',
    'sessionFinish',
    'keyPress',
    'modeSwitch',
    'settingChange',
    'lessonComplete',
    'gameStateChange',
];
exports.MOD_RULE_IDS = ['game.baseHp', 'game.baseLives'];
exports.MOD_PANEL_LOCATIONS = ['page-top', 'page-bottom', 'overlay'];
exports.MOD_MODE_GROUPS = ['top', 'bottom'];
exports.MOD_USER_SETTING_KEYS = [
    'speedUnit',
    'cursorStyle',
    'cursorSmooth',
    'highlightCurrentChar',
    'textDisplay',
    'theme',
    'interfaceLanguage',
    'language',
    'layout',
    'useYo',
    'showKeyboard',
    'showHands',
    'handsOpacity',
    'keyStrokeWidth',
    'keyboardPanelHeight',
    'keyboardPanelOffset',
    'keyboardPanelZoom',
    'endWithSpace',
    'textFontSize',
    'focusMode',
    'interfaceDensity',
    'largeText',
    'reducedMotion',
    'highContrast',
    'showStats',
    'showTextPanel',
    'keyboardPosition',
    'colorVisionMode',
    'onboardingCompleted',
];
function isExtensionCatalogKind(value) {
    return isStringIn(exports.EXTENSION_CATALOG_KINDS, value);
}
function isExtensionSourceType(value) {
    return isStringIn(exports.EXTENSION_SOURCE_TYPES, value);
}
function isExtensionCatalogEntryStatus(value) {
    return isStringIn(exports.EXTENSION_CATALOG_ENTRY_STATUSES, value);
}
function isExtensionCatalogInstallSupport(value) {
    return isStringIn(exports.EXTENSION_CATALOG_INSTALL_SUPPORTS, value);
}
function isExtensionCatalogIssueStage(value) {
    return isStringIn(exports.EXTENSION_CATALOG_ISSUE_STAGES, value);
}
function isExtensionCatalogIssueSeverity(value) {
    return isStringIn(exports.EXTENSION_CATALOG_ISSUE_SEVERITIES, value);
}
function isExtensionCatalogIssueFallback(value) {
    return isStringIn(exports.EXTENSION_CATALOG_ISSUE_FALLBACKS, value);
}
function isExtensionSourceSyncStatus(value) {
    return isStringIn(exports.EXTENSION_SOURCE_SYNC_STATUSES, value);
}
function isExtensionCatalogDuplicateRecommendationReason(value) {
    return isStringIn(exports.EXTENSION_CATALOG_DUPLICATE_RECOMMENDATION_REASONS, value);
}
function isModPermission(value) {
    return isStringIn(exports.MOD_PERMISSIONS, value);
}
function normalizeModPermissions(value) {
    if (!Array.isArray(value))
        return [];
    return unique(value.filter(isModPermission));
}
function isModEventName(value) {
    return isStringIn(exports.MOD_EVENT_NAMES, value);
}
function isModRuleId(value) {
    return isStringIn(exports.MOD_RULE_IDS, value);
}
function isModRuleValue(ruleId, value) {
    return (ruleId === 'game.baseHp' || ruleId === 'game.baseLives')
        && typeof value === 'number'
        && Number.isFinite(value);
}
function isModPanelLocation(value) {
    return isStringIn(exports.MOD_PANEL_LOCATIONS, value);
}
function isModPanel(value) {
    if (!isRecord(value))
        return false;
    return isNonEmptyString(value.id) && isModPanelLocation(value.location) && typeof value.html === 'string';
}
function isModModeDefinition(value) {
    if (!isRecord(value))
        return false;
    return isNonEmptyString(value.id)
        && isNonEmptyString(value.label)
        && typeof value.icon === 'string'
        && isStringIn(exports.MOD_MODE_GROUPS, value.group)
        && typeof value.html === 'string';
}
function isModUserSettingKey(value) {
    return isStringIn(exports.MOD_USER_SETTING_KEYS, value);
}
function isModUserSettingValue(key, value) {
    switch (key) {
        case 'speedUnit':
            return isStringIn(['wpm', 'cpm', 'cps'], value);
        case 'cursorStyle':
            return isStringIn(['underline', 'block', 'line'], value);
        case 'cursorSmooth':
            return isStringIn(['smooth', 'instant'], value);
        case 'textDisplay':
            return isStringIn(['block', 'running'], value);
        case 'interfaceDensity':
            return isStringIn(['compact', 'default', 'comfortable'], value);
        case 'keyboardPosition':
            return isStringIn(['bottom', 'below-text'], value);
        case 'highlightCurrentChar':
        case 'useYo':
        case 'showKeyboard':
        case 'showHands':
        case 'endWithSpace':
        case 'focusMode':
        case 'largeText':
        case 'reducedMotion':
        case 'highContrast':
        case 'showStats':
        case 'showTextPanel':
        case 'onboardingCompleted':
            return typeof value === 'boolean';
        case 'handsOpacity':
        case 'keyStrokeWidth':
        case 'keyboardPanelHeight':
        case 'keyboardPanelOffset':
        case 'keyboardPanelZoom':
        case 'textFontSize':
            return typeof value === 'number' && Number.isFinite(value);
        case 'theme':
        case 'interfaceLanguage':
        case 'language':
        case 'layout':
        case 'colorVisionMode':
            return isNonEmptyString(value);
        default:
            return false;
    }
}
function normalizeModWords(value) {
    if (!Array.isArray(value))
        return [];
    return unique(value.filter((entry) => isNonEmptyString(entry)).map(entry => entry.trim()));
}
function isModLesson(value) {
    if (!isRecord(value))
        return false;
    return isNonEmptyString(value.id)
        && isNonEmptyString(value.name)
        && Array.isArray(value.keys)
        && value.keys.every(key => typeof key === 'string');
}
function normalizeModLessons(value) {
    return Array.isArray(value) ? value.filter(isModLesson) : [];
}
function isModInterfaceLocaleDefinition(value) {
    if (!isRecord(value))
        return false;
    return isNonEmptyString(value.id)
        && isNonEmptyString(value.label)
        && isNonEmptyString(value.nativeLabel)
        && isRecord(value.dictionary);
}
function isModGameAchievementDefinition(value) {
    if (!isRecord(value))
        return false;
    return isNonEmptyString(value.id)
        && isNonEmptyString(value.name)
        && isNonEmptyString(value.description)
        && isNonEmptyString(value.category)
        && (value.conditions === undefined
            || (Array.isArray(value.conditions)
                && value.conditions.every(condition => isRecord(condition) && isNonEmptyString(condition.type))));
}
function isModGameItemDefinition(value) {
    if (!isRecord(value))
        return false;
    return isNonEmptyString(value.id)
        && isNonEmptyString(value.name)
        && isNonEmptyString(value.shortName)
        && isNonEmptyString(value.description)
        && isOneOf([1, 2, 3], value.rarity)
        && value.slotType === 'trinket'
        && typeof value.icon === 'string'
        && isOneOf(['simple', 'durable'], value.rewardKind)
        && isOptionalNumber(value.speedRequirementReductionPercent)
        && isOptionalNumber(value.accuracyRequirementReduction)
        && isOptionalNumber(value.bossTimerBonusSeconds)
        && isOptionalNumber(value.enemyAttackReduction)
        && isOptionalNumber(value.enemyDefenseReduction)
        && isOptionalNumber(value.dodgeBonus)
        && isOptionalNumber(value.playerAttackBonus)
        && isOptionalNumber(value.playerDamageBonus)
        && isOptionalNumber(value.dmgCoeff)
        && isOptionalNumber(value.defCoeff)
        && isOptionalNumber(value.critBonus)
        && (value.maxDurability === undefined || value.maxDurability === null || isFiniteNumber(value.maxDurability))
        && (value.durabilityRules === undefined || value.durabilityRules === null || isDurabilityRules(value.durabilityRules))
        && Array.isArray(value.effects)
        && value.effects.every(isGameItemEffect);
}
function normalizeThemeOptionalString(value) {
    if (typeof value !== 'string')
        return undefined;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : undefined;
}
function normalizeThemeStringArray(value) {
    if (!Array.isArray(value))
        return undefined;
    const normalized = value
        .filter((entry) => typeof entry === 'string')
        .map(entry => entry.trim())
        .filter(Boolean);
    return normalized.length > 0 ? normalized : undefined;
}
function normalizeThemeStringRecord(value) {
    if (!isRecord(value))
        return undefined;
    const entries = Object.entries(value)
        .filter(([, entryValue]) => typeof entryValue === 'string')
        .map(([key, entryValue]) => [key.trim(), entryValue.trim()])
        .filter(([key, entryValue]) => key.length > 0 && entryValue.length > 0);
    return entries.length > 0 ? Object.fromEntries(entries) : undefined;
}
function normalizeThemeColors(value) {
    if (!isRecord(value))
        return undefined;
    const bg = normalizeThemeOptionalString(value.bg);
    const surface = normalizeThemeOptionalString(value.surface);
    const surface2 = normalizeThemeOptionalString(value.surface2);
    const text = normalizeThemeOptionalString(value.text);
    const subtext = normalizeThemeOptionalString(value.subtext);
    const accent = normalizeThemeOptionalString(value.accent);
    const green = normalizeThemeOptionalString(value.green);
    const red = normalizeThemeOptionalString(value.red);
    const yellow = normalizeThemeOptionalString(value.yellow);
    if (!bg || !surface || !surface2 || !text || !subtext || !accent || !green || !red || !yellow)
        return undefined;
    return {
        bg,
        surface,
        surface2,
        surface3: normalizeThemeOptionalString(value.surface3),
        text,
        textDim: normalizeThemeOptionalString(value.textDim),
        subtext,
        accent,
        accentHover: normalizeThemeOptionalString(value.accentHover),
        accentDim: normalizeThemeOptionalString(value.accentDim),
        green,
        red,
        yellow,
        fontSans: normalizeThemeOptionalString(value.fontSans),
        fontMono: normalizeThemeOptionalString(value.fontMono),
        radius: normalizeThemeOptionalString(value.radius),
        radiusSm: normalizeThemeOptionalString(value.radiusSm),
        transitionSpeed: normalizeThemeOptionalString(value.transitionSpeed),
    };
}
function hasThemeStyleContent(style) {
    return Boolean(style.colors
        || style.css
        || style.scss
        || (style.variables && Object.keys(style.variables).length > 0)
        || (style.bodyClasses && style.bodyClasses.length > 0)
        || (style.rootClasses && style.rootClasses.length > 0)
        || (style.bodyAttributes && Object.keys(style.bodyAttributes).length > 0)
        || (style.rootAttributes && Object.keys(style.rootAttributes).length > 0));
}
function isExtensionCatalogEntryBlocked(entry) {
    return entry.status === 'invalid'
        || entry.status === 'source-disabled'
        || entry.status === 'source-error'
        || entry.status === 'incompatible'
        || entry.installSupport !== 'direct'
        || entry.issues.some(issue => issue.fallback === 'blocked-install');
}
function canInstallExtensionCatalogEntry(entry) {
    return !isExtensionCatalogEntryBlocked(entry) && entry.status !== 'installed';
}
function getExtensionCatalogEntryBlockReason(entry) {
    const blockingIssue = entry.issues.find(issue => issue.fallback === 'blocked-install' || issue.severity === 'error');
    if (blockingIssue)
        return blockingIssue.message;
    if (entry.status === 'invalid')
        return entry.lastError ?? 'Catalog entry is invalid.';
    if (entry.status === 'source-disabled')
        return 'Extension source is disabled.';
    if (entry.status === 'source-error')
        return entry.lastError ?? 'Extension source is not synchronized.';
    if (entry.status === 'incompatible')
        return 'Catalog entry is not compatible with this app version.';
    if (entry.installSupport !== 'direct')
        return 'Catalog entry requires manual installation.';
    return undefined;
}
function hasExtensionCatalogAttention(entry) {
    return entry.status === 'incompatible'
        || entry.status === 'invalid'
        || entry.status === 'source-disabled'
        || entry.status === 'source-error'
        || entry.installSupport === 'manual'
        || entry.issues.length > 0
        || entry.duplicateRecommendationReason !== undefined
        || entry.duplicateSourceIds.length > 0;
}
function isStringIn(values, value) {
    return typeof value === 'string' && values.includes(value);
}
function isOneOf(values, value) {
    return values.includes(value);
}
function isRecord(value) {
    return typeof value === 'object' && value !== null;
}
function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
}
function isFiniteNumber(value) {
    return typeof value === 'number' && Number.isFinite(value);
}
function isOptionalNumber(value) {
    return value === undefined || isFiniteNumber(value);
}
function unique(values) {
    return [...new Set(values)];
}
function isGameItemEffect(value) {
    if (!isRecord(value))
        return false;
    return isStringIn([
        'speed',
        'accuracy',
        'timer',
        'lives',
        'reward',
        'enemyAttack',
        'enemyDefense',
        'dodge',
        'playerAttack',
        'playerDamage',
        'dmgCoeff',
        'defCoeff',
        'critBonus',
    ], value.kind)
        && isFiniteNumber(value.value)
        && isStringIn(['flat', 'percent', 'seconds'], value.unit)
        && typeof value.description === 'string';
}
function isDurabilityRules(value) {
    if (!isRecord(value))
        return false;
    return isFiniteNumber(value.normalPass)
        && isFiniteNumber(value.normalFail)
        && isFiniteNumber(value.bossPass)
        && isFiniteNumber(value.bossFail);
}
//# sourceMappingURL=contracts.js.map