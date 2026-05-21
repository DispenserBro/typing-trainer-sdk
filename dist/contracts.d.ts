export declare const ADDON_MANIFEST_VERSION = 1;
export declare const ADDON_MANIFEST_TYPE = "content";
export declare const MOD_MANIFEST_TYPE = "mod";
export declare const THEME_MANIFEST_VERSION = 1;
export declare const THEME_MANIFEST_TYPE = "theme";
export declare const EXTENSION_SOURCE_MANIFEST_VERSION = 1;
export declare const EXTENSION_SOURCE_MANIFEST_TYPE = "extension-source";
export declare const EXTENSION_SOURCE_TYPES: readonly ["local", "url", "github"];
export type ExtensionSourceType = typeof EXTENSION_SOURCE_TYPES[number];
export declare const EXTENSION_CATALOG_KINDS: readonly ["addons", "mods", "themes"];
export type ExtensionCatalogKind = typeof EXTENSION_CATALOG_KINDS[number];
export declare const EXTENSION_CATALOG_ENTRY_STATUSES: readonly ["available", "installed", "update-available", "source-disabled", "source-error", "incompatible", "invalid"];
export type ExtensionCatalogEntryStatus = typeof EXTENSION_CATALOG_ENTRY_STATUSES[number];
export declare const EXTENSION_CATALOG_INSTALL_SUPPORTS: readonly ["direct", "manual"];
export type ExtensionCatalogInstallSupport = typeof EXTENSION_CATALOG_INSTALL_SUPPORTS[number];
export declare const EXTENSION_CATALOG_ISSUE_STAGES: readonly ["manifest", "list", "card", "package"];
export type ExtensionCatalogIssueStage = typeof EXTENSION_CATALOG_ISSUE_STAGES[number];
export declare const EXTENSION_CATALOG_ISSUE_SEVERITIES: readonly ["warning", "error"];
export type ExtensionCatalogIssueSeverity = typeof EXTENSION_CATALOG_ISSUE_SEVERITIES[number];
export declare const EXTENSION_CATALOG_ISSUE_FALLBACKS: readonly ["stale-cache", "skipped-card", "manual-only", "blocked-install"];
export type ExtensionCatalogIssueFallback = typeof EXTENSION_CATALOG_ISSUE_FALLBACKS[number];
export declare const EXTENSION_SOURCE_SYNC_STATUSES: readonly ["never", "ready", "error"];
export type ExtensionSourceSyncStatus = typeof EXTENSION_SOURCE_SYNC_STATUSES[number];
export declare const EXTENSION_CATALOG_DUPLICATE_RECOMMENDATION_REASONS: readonly ["newer-available", "newest-blocked"];
export type ExtensionCatalogDuplicateRecommendationReason = typeof EXTENSION_CATALOG_DUPLICATE_RECOMMENDATION_REASONS[number];
export declare const MOD_PERMISSIONS: readonly ["sections", "settings", "items", "achievements", "rules", "ui", "events", "words", "lessons", "i18n", "modes"];
export type ModPermission = typeof MOD_PERMISSIONS[number];
export declare const MOD_EVENT_NAMES: readonly ["sessionStart", "sessionFinish", "keyPress", "modeSwitch", "settingChange", "lessonComplete", "gameStateChange"];
export type ModEventName = typeof MOD_EVENT_NAMES[number];
export declare const MOD_RULE_IDS: readonly ["game.baseHp", "game.baseLives"];
export type ModRuleId = typeof MOD_RULE_IDS[number];
export interface ModRuleValueMap {
    'game.baseHp': number;
    'game.baseLives': number;
}
export type ModRuleValue = ModRuleValueMap[ModRuleId];
export declare const MOD_PANEL_LOCATIONS: readonly ["page-top", "page-bottom", "overlay"];
export type ModPanelLocation = typeof MOD_PANEL_LOCATIONS[number];
export declare const MOD_MODE_GROUPS: readonly ["top", "bottom"];
export type ModModeGroup = typeof MOD_MODE_GROUPS[number];
export type SpeedUnit = 'wpm' | 'cpm' | 'cps';
export type TextDisplayMode = 'block' | 'running';
export type InterfaceDensity = 'compact' | 'default' | 'comfortable';
export type KeyboardPosition = 'bottom' | 'below-text';
export interface UserSettings {
    speedUnit: SpeedUnit;
    cursorStyle: 'underline' | 'block' | 'line';
    cursorSmooth: 'smooth' | 'instant';
    highlightCurrentChar: boolean;
    textDisplay: TextDisplayMode;
    theme: string;
    interfaceLanguage: string;
    language: string;
    layout: string;
    useYo: boolean;
    showKeyboard: boolean;
    showHands: boolean;
    handsOpacity: number;
    keyStrokeWidth: number;
    keyboardPanelHeight: number;
    keyboardPanelOffset: number;
    keyboardPanelZoom: number;
    endWithSpace: boolean;
    textFontSize: number;
    focusMode: boolean;
    interfaceDensity: InterfaceDensity;
    largeText: boolean;
    reducedMotion: boolean;
    highContrast: boolean;
    showStats: boolean;
    showTextPanel: boolean;
    keyboardPosition: KeyboardPosition;
    colorVisionMode: string;
    onboardingCompleted: boolean;
}
export declare const MOD_USER_SETTING_KEYS: readonly ["speedUnit", "cursorStyle", "cursorSmooth", "highlightCurrentChar", "textDisplay", "theme", "interfaceLanguage", "language", "layout", "useYo", "showKeyboard", "showHands", "handsOpacity", "keyStrokeWidth", "keyboardPanelHeight", "keyboardPanelOffset", "keyboardPanelZoom", "endWithSpace", "textFontSize", "focusMode", "interfaceDensity", "largeText", "reducedMotion", "highContrast", "showStats", "showTextPanel", "keyboardPosition", "colorVisionMode", "onboardingCompleted"];
export type TranslationNode = string | TranslationDictionary | PluralTranslation;
export interface PluralTranslation {
    zero?: string;
    one?: string;
    few?: string;
    many?: string;
    other?: string;
}
export interface TranslationDictionary {
    [key: string]: TranslationNode;
}
export interface AddonInterfaceLocaleDefinition {
    id: string;
    label: string;
    nativeLabel: string;
    dictionary: TranslationDictionary;
}
export interface FingerMap {
    index_left: string[];
    index_right: string[];
    middle_left: string[];
    middle_right: string[];
    ring_left: string[];
    ring_right: string[];
    pinky_left: string[];
    pinky_right: string[];
}
export type FingerName = keyof FingerMap;
export type LessonType = 'keys' | 'row' | 'bigrams' | 'transitions' | 'rhythm';
export type LayoutRow = 'top' | 'middle' | 'bottom';
export interface LayoutRows {
    top: string[];
    middle: string[];
    bottom: string[];
}
export interface Lesson {
    id: string;
    name: string;
    keys: string[];
    section?: string;
    description?: string;
    type?: LessonType;
    row?: LayoutRow;
    bigramSet?: string;
    bigrams?: string[];
    transitionRows?: LayoutRow[];
    focusFingers?: FingerName[];
}
export interface Layout {
    label: string;
    lang: string;
    fingers: FingerMap;
    rows: LayoutRows;
    lessonOrder: Lesson[];
    practiceUnlockOrder: string[];
}
export interface LanguageInfo {
    id: string;
    label: string;
    wordsFile: string;
}
export type GameItemRarity = 1 | 2 | 3;
export type GameItemSlotType = 'trinket';
export type GameItemRewardKind = 'simple' | 'durable';
export type GameItemEffectKind = 'speed' | 'accuracy' | 'timer' | 'lives' | 'reward' | 'enemyAttack' | 'enemyDefense' | 'dodge' | 'playerAttack' | 'playerDamage' | 'dmgCoeff' | 'defCoeff' | 'critBonus';
export interface GameItemEffect {
    kind: GameItemEffectKind;
    value: number;
    unit: 'flat' | 'percent' | 'seconds';
    description: string;
}
export interface GameDurabilityRules {
    normalPass: number;
    normalFail: number;
    bossPass: number;
    bossFail: number;
}
export interface GameItemDefinition {
    id: string;
    name: string;
    shortName: string;
    description: string;
    rarity: GameItemRarity;
    slotType: GameItemSlotType;
    icon: string;
    rewardKind: GameItemRewardKind;
    bossOnly?: boolean;
    speedRequirementReductionPercent?: number;
    accuracyRequirementReduction?: number;
    bossTimerBonusSeconds?: number;
    enemyAttackReduction?: number;
    enemyDefenseReduction?: number;
    dodgeBonus?: number;
    playerAttackBonus?: number;
    playerDamageBonus?: number;
    dmgCoeff?: number;
    defCoeff?: number;
    critBonus?: number;
    maxDurability?: number | null;
    durabilityRules?: GameDurabilityRules | null;
    effects: GameItemEffect[];
}
export type AchievementCategory = 'game' | 'practice' | 'lessons' | 'test' | string;
export type AchievementCondition = {
    type: string;
    [key: string]: unknown;
};
export interface GameAchievementDefinition {
    id: string;
    name: string;
    description: string;
    category: AchievementCategory;
    conditions?: AchievementCondition[];
}
export type CustomPracticePackKind = 'words' | 'sentences' | 'mixed';
export interface AddonWordsResource {
    lang: string;
    words: string[];
}
export interface AddonLessonsResource {
    layoutId: string;
    lessons: Lesson[];
}
export interface AddonLayoutResource {
    id: string;
    layout: Layout;
}
export interface AddonLanguageResource {
    language: LanguageInfo;
    words: string[];
}
export interface AddonItemsResource {
    items: GameItemDefinition[];
}
export interface AddonAchievementsResource {
    achievements: GameAchievementDefinition[];
}
export interface AddonThemesResource {
    themes: Record<string, CustomThemeColors>;
}
export interface AddonPracticeContentPack {
    id: string;
    name: string;
    description?: string;
    language: string;
    kind: CustomPracticePackKind;
    items: string[];
}
export interface AddonPracticePacksResource {
    packs: AddonPracticeContentPack[];
}
export interface AddonInterfaceLocalesResource {
    locales: AddonInterfaceLocaleDefinition[];
}
export interface AddonResources {
    words?: AddonWordsResource[];
    lessons?: AddonLessonsResource[];
    layouts?: AddonLayoutResource[];
    languages?: AddonLanguageResource[];
    items?: AddonItemsResource;
    achievements?: AddonAchievementsResource;
    themes?: AddonThemesResource;
    practicePacks?: AddonPracticePacksResource;
    interfaceLocales?: AddonInterfaceLocalesResource;
    locales?: AddonInterfaceLocaleDefinition[];
}
export interface AddonManifest {
    manifestVersion: number;
    id: string;
    name: string;
    version: string;
    icon?: string;
    description?: string;
    author?: string;
    minAppVersion?: string;
    type: typeof ADDON_MANIFEST_TYPE;
    dependencies?: string[];
    resources?: AddonResources;
    locales?: AddonInterfaceLocaleDefinition[];
}
export interface ModManifest {
    manifestVersion: number;
    id: string;
    name: string;
    version: string;
    icon?: string;
    description?: string;
    author?: string;
    minAppVersion?: string;
    type: typeof MOD_MANIFEST_TYPE;
    entry: string;
    files?: string[];
    permissions: ModPermission[];
    dependencies?: string[];
}
export interface CustomThemeColors {
    bg: string;
    surface: string;
    surface2: string;
    surface3?: string;
    text: string;
    textDim?: string;
    subtext: string;
    accent: string;
    accentHover?: string;
    accentDim?: string;
    green: string;
    red: string;
    yellow: string;
    fontSans?: string;
    fontMono?: string;
    radius?: string;
    radiusSm?: string;
    transitionSpeed?: string;
}
export interface ThemeStyleDefinition {
    colors?: CustomThemeColors;
    variables?: Record<string, string>;
    css?: string;
    scss?: string;
    compiledScss?: string;
    bodyClasses?: string[];
    rootClasses?: string[];
    bodyAttributes?: Record<string, string>;
    rootAttributes?: Record<string, string>;
}
export interface ThemeManifest {
    manifestVersion: number;
    id: string;
    name: string;
    version: string;
    icon?: string;
    description?: string;
    author?: string;
    minAppVersion?: string;
    type: typeof THEME_MANIFEST_TYPE;
    preview?: Partial<CustomThemeColors>;
    style: ThemeStyleDefinition;
}
export interface ExtensionSourceCatalogRefs {
    addons?: string;
    mods?: string;
    themes?: string;
}
export interface ExtensionSourceCardRefs {
    source?: string;
    addons?: string;
    mods?: string;
    themes?: string;
}
export interface ExtensionSourceManifest {
    manifestVersion: number;
    id: string;
    name: string;
    version: string;
    icon?: string;
    type: typeof EXTENSION_SOURCE_MANIFEST_TYPE;
    description?: string;
    author?: string;
    basePath?: string;
    lists: ExtensionSourceCatalogRefs;
    cards?: ExtensionSourceCardRefs;
}
export interface ExtensionCatalogIssue {
    stage: ExtensionCatalogIssueStage;
    severity: ExtensionCatalogIssueSeverity;
    message: string;
    code?: string;
    params?: Record<string, string | number>;
    target?: string;
    fallback?: ExtensionCatalogIssueFallback;
}
export interface ExtensionCatalogCompatibility {
    appVersion: string;
    compatible: boolean;
    minAppVersion?: string;
}
export interface ExtensionCatalogEntry {
    id: string;
    sourceId: string;
    sourceName: string;
    sourceEnabled: boolean;
    kind: ExtensionCatalogKind;
    entryId: string;
    manifestId?: string;
    manifestName?: string;
    manifestVersion?: string;
    icon?: string;
    manifestDescription?: string;
    manifestAuthor?: string;
    manifestType?: string;
    minAppVersion?: string;
    compatibility?: ExtensionCatalogCompatibility;
    installedVersion?: string;
    status: ExtensionCatalogEntryStatus;
    installSupport: ExtensionCatalogInstallSupport;
    dependencies: string[];
    packageFiles: string[];
    permissions: ModPermission[];
    duplicateSourceIds: string[];
    duplicateSourceNames: string[];
    duplicatePreferredSourceName?: string;
    duplicatePreferredVersion?: string;
    duplicateRecommendationReason?: ExtensionCatalogDuplicateRecommendationReason;
    resolvedManifestUri?: string;
    resolvedCardUri?: string;
    cardMarkdown?: string;
    lastError?: string;
    issues: ExtensionCatalogIssue[];
}
export interface ModPanel {
    id: string;
    location: ModPanelLocation;
    html: string;
}
export interface ModModeDefinition {
    id: string;
    label: string;
    icon: string;
    group: ModModeGroup;
    html: string;
}
export type SessionMode = 'test' | 'lesson' | 'practice' | 'game';
export interface SessionKeypress {
    position: number;
    expected: string;
    actual: string;
    correct: boolean;
    interval: number;
    timestamp: number;
}
export interface HistoryEntry {
    date: string;
    mode: SessionMode;
    wpm: number;
    acc: number;
    contentScenarioId?: string;
    trainingMode?: string;
    contentMode?: string;
    durationSeconds?: number;
    gameLevel?: number;
    gameStageType?: 'normal' | 'boss';
    passed?: boolean;
    victory?: boolean;
    timedOut?: boolean;
    charStats?: Record<string, {
        hits: number;
        misses: number;
        totalTime: number;
    }>;
}
export interface ModSessionStartEvent {
    mode: SessionMode;
    textLength: number;
    lessonIndex: number | null;
}
export interface ModSessionFinishEvent {
    layoutId: string;
    entry: HistoryEntry;
}
export interface ModKeyPressEvent {
    mode: SessionMode;
    lessonIndex: number | null;
    textLength: number;
    keypress: SessionKeypress;
}
export interface ModModeSwitchEvent {
    fromMode: string;
    toMode: string;
}
export interface ModSettingChangeEvent {
    scope: 'user' | 'practice';
    key: string;
    previousValue: unknown;
    nextValue: unknown;
}
export interface ModLessonCompleteEvent {
    layoutId: string;
    lessonId: string;
    lessonName: string;
    lessonIndex: number;
    section: string | null;
    sectionCompleted: boolean;
    allCompleted: boolean;
}
export interface ModGameStateChangeEvent {
    previousState: unknown;
    nextState: unknown;
}
export interface ModEventPayloadMap {
    sessionStart: ModSessionStartEvent;
    sessionFinish: ModSessionFinishEvent;
    keyPress: ModKeyPressEvent;
    modeSwitch: ModModeSwitchEvent;
    settingChange: ModSettingChangeEvent;
    lessonComplete: ModLessonCompleteEvent;
    gameStateChange: ModGameStateChangeEvent;
}
export type ModEventHandler<K extends ModEventName = ModEventName> = (data: ModEventPayloadMap[K]) => void;
export interface ModSectionsAPI {
    disable(sectionId: string): void;
    enable(sectionId: string): void;
    getDisabled(): string[];
}
export interface ModSettingsAPI {
    override<K extends keyof UserSettings>(key: K, value: UserSettings[K]): void;
    removeOverride(key: string): void;
    get<K extends keyof UserSettings>(key: K): UserSettings[K];
}
export interface ModItemsAPI {
    add(item: GameItemDefinition): void;
    remove(itemId: string): void;
    replace(itemId: string, item: GameItemDefinition): void;
    getAll(): GameItemDefinition[];
}
export interface ModAchievementsAPI {
    add(achievement: GameAchievementDefinition): void;
    remove(achievementId: string): void;
    replace(achievementId: string, achievement: GameAchievementDefinition): void;
    getAll(): GameAchievementDefinition[];
}
export interface ModRulesAPI {
    set<K extends ModRuleId>(ruleId: K, value: ModRuleValueMap[K]): void;
    remove(ruleId: ModRuleId): void;
    get<K extends ModRuleId>(ruleId: K): ModRuleValueMap[K] | undefined;
}
export interface ModEventsAPI {
    on<K extends ModEventName>(event: K, handler: ModEventHandler<K>): void;
    off<K extends ModEventName>(event: K, handler: ModEventHandler<K>): void;
}
export interface ModWordsAPI {
    add(words: string[]): void;
    remove(words: string[]): void;
    getAll(): string[];
}
export interface ModLessonsAPI {
    add(layoutId: string, lessons: Lesson[]): void;
    remove(layoutId: string, lessonIds: string[]): void;
    replace(layoutId: string, lessonId: string, lesson: Lesson): void;
    getAll(layoutId: string): Lesson[];
}
export interface ModUIAPI {
    registerPanel(panel: ModPanel): void;
    removePanel(panelId: string): void;
    injectCSS(css: string): void;
}
export interface ModModesAPI {
    register(mode: ModModeDefinition): void;
    unregister(modeId: string): void;
}
export interface ModI18nAPI {
    registerLocale(locale: AddonInterfaceLocaleDefinition): void;
    registerLocales(locales: AddonInterfaceLocaleDefinition[]): void;
}
export interface ModLogAPI {
    info(message: string): void;
    warn(message: string): void;
    error(message: string): void;
}
export interface ModAPI {
    readonly modId: string;
    readonly modName: string;
    sections: ModSectionsAPI;
    settings: ModSettingsAPI;
    items: ModItemsAPI;
    achievements: ModAchievementsAPI;
    rules: ModRulesAPI;
    events: ModEventsAPI;
    words: ModWordsAPI;
    lessons: ModLessonsAPI;
    ui: ModUIAPI;
    modes: ModModesAPI;
    i18n: ModI18nAPI;
    log: ModLogAPI;
}
export declare function isExtensionCatalogKind(value: unknown): value is ExtensionCatalogKind;
export declare function isExtensionSourceType(value: unknown): value is ExtensionSourceType;
export declare function isExtensionCatalogEntryStatus(value: unknown): value is ExtensionCatalogEntryStatus;
export declare function isExtensionCatalogInstallSupport(value: unknown): value is ExtensionCatalogInstallSupport;
export declare function isExtensionCatalogIssueStage(value: unknown): value is ExtensionCatalogIssueStage;
export declare function isExtensionCatalogIssueSeverity(value: unknown): value is ExtensionCatalogIssueSeverity;
export declare function isExtensionCatalogIssueFallback(value: unknown): value is ExtensionCatalogIssueFallback;
export declare function isExtensionSourceSyncStatus(value: unknown): value is ExtensionSourceSyncStatus;
export declare function isExtensionCatalogDuplicateRecommendationReason(value: unknown): value is ExtensionCatalogDuplicateRecommendationReason;
export declare function isModPermission(value: unknown): value is ModPermission;
export declare function normalizeModPermissions(value: unknown): ModPermission[];
export declare function isModEventName(value: unknown): value is ModEventName;
export declare function isModRuleId(value: unknown): value is ModRuleId;
export declare function isModRuleValue(ruleId: ModRuleId, value: unknown): value is ModRuleValue;
export declare function isModPanelLocation(value: unknown): value is ModPanelLocation;
export declare function isModPanel(value: unknown): value is ModPanel;
export declare function isModModeDefinition(value: unknown): value is ModModeDefinition;
export declare function isModUserSettingKey(value: unknown): value is keyof UserSettings;
export declare function isModUserSettingValue<K extends keyof UserSettings>(key: K, value: unknown): value is UserSettings[K];
export declare function normalizeModWords(value: unknown): string[];
export declare function isModLesson(value: unknown): value is Lesson;
export declare function normalizeModLessons(value: unknown): Lesson[];
export declare function isModInterfaceLocaleDefinition(value: unknown): value is AddonInterfaceLocaleDefinition;
export declare function isModGameAchievementDefinition(value: unknown): value is GameAchievementDefinition;
export declare function isModGameItemDefinition(value: unknown): value is GameItemDefinition;
export declare function normalizeThemeOptionalString(value: unknown): string | undefined;
export declare function normalizeThemeStringArray(value: unknown): string[] | undefined;
export declare function normalizeThemeStringRecord(value: unknown): {
    [k: string]: string;
} | undefined;
export declare function normalizeThemeColors(value: unknown): CustomThemeColors | undefined;
export declare function hasThemeStyleContent(style: ThemeStyleDefinition): boolean;
export declare function isExtensionCatalogEntryBlocked(entry: ExtensionCatalogEntry): boolean;
export declare function canInstallExtensionCatalogEntry(entry: ExtensionCatalogEntry): boolean;
export declare function getExtensionCatalogEntryBlockReason(entry: ExtensionCatalogEntry): string | undefined;
export declare function hasExtensionCatalogAttention(entry: ExtensionCatalogEntry): boolean;
