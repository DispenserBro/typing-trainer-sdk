/* Public Typing Trainer SDK contracts.
   This file is intentionally self-contained: extension authors should not need
   the application source tree to type or validate addon/mod/theme packages. */

export const ADDON_MANIFEST_VERSION = 1;
export const ADDON_MANIFEST_TYPE = 'content';
export const MOD_MANIFEST_TYPE = 'mod';
export const THEME_MANIFEST_VERSION = 1;
export const THEME_MANIFEST_TYPE = 'theme';
export const EXTENSION_SOURCE_MANIFEST_VERSION = 1;
export const EXTENSION_SOURCE_MANIFEST_TYPE = 'extension-source';

export const EXTENSION_SOURCE_TYPES = ['local', 'url', 'github'] as const;
export type ExtensionSourceType = typeof EXTENSION_SOURCE_TYPES[number];

export const EXTENSION_CATALOG_KINDS = ['addons', 'mods', 'themes'] as const;
export type ExtensionCatalogKind = typeof EXTENSION_CATALOG_KINDS[number];

export const EXTENSION_CATALOG_ENTRY_STATUSES = [
  'available',
  'installed',
  'update-available',
  'source-disabled',
  'source-error',
  'incompatible',
  'invalid',
] as const;
export type ExtensionCatalogEntryStatus = typeof EXTENSION_CATALOG_ENTRY_STATUSES[number];

export const EXTENSION_CATALOG_INSTALL_SUPPORTS = ['direct', 'manual'] as const;
export type ExtensionCatalogInstallSupport = typeof EXTENSION_CATALOG_INSTALL_SUPPORTS[number];

export const EXTENSION_CATALOG_ISSUE_STAGES = ['manifest', 'list', 'card', 'package'] as const;
export type ExtensionCatalogIssueStage = typeof EXTENSION_CATALOG_ISSUE_STAGES[number];

export const EXTENSION_CATALOG_ISSUE_SEVERITIES = ['warning', 'error'] as const;
export type ExtensionCatalogIssueSeverity = typeof EXTENSION_CATALOG_ISSUE_SEVERITIES[number];

export const EXTENSION_CATALOG_ISSUE_FALLBACKS = [
  'stale-cache',
  'skipped-card',
  'manual-only',
  'blocked-install',
] as const;
export type ExtensionCatalogIssueFallback = typeof EXTENSION_CATALOG_ISSUE_FALLBACKS[number];

export const EXTENSION_SOURCE_SYNC_STATUSES = ['never', 'ready', 'error'] as const;
export type ExtensionSourceSyncStatus = typeof EXTENSION_SOURCE_SYNC_STATUSES[number];

export const EXTENSION_CATALOG_DUPLICATE_RECOMMENDATION_REASONS = [
  'newer-available',
  'newest-blocked',
] as const;
export type ExtensionCatalogDuplicateRecommendationReason =
  typeof EXTENSION_CATALOG_DUPLICATE_RECOMMENDATION_REASONS[number];

export const MOD_PERMISSIONS = [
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
] as const;
export type ModPermission = typeof MOD_PERMISSIONS[number];

export const MOD_EVENT_NAMES = [
  'sessionStart',
  'sessionFinish',
  'keyPress',
  'modeSwitch',
  'settingChange',
  'lessonComplete',
  'gameStateChange',
] as const;
export type ModEventName = typeof MOD_EVENT_NAMES[number];

export const MOD_RULE_IDS = ['game.baseHp', 'game.baseLives'] as const;
export type ModRuleId = typeof MOD_RULE_IDS[number];

export interface ModRuleValueMap {
  'game.baseHp': number;
  'game.baseLives': number;
}
export type ModRuleValue = ModRuleValueMap[ModRuleId];

export const MOD_PANEL_LOCATIONS = ['page-top', 'page-bottom', 'overlay'] as const;
export type ModPanelLocation = typeof MOD_PANEL_LOCATIONS[number];

export const MOD_MODE_GROUPS = ['top', 'bottom'] as const;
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

export const MOD_USER_SETTING_KEYS = [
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
] as const satisfies readonly (keyof UserSettings)[];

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
export type GameItemEffectKind =
  | 'speed'
  | 'accuracy'
  | 'timer'
  | 'lives'
  | 'reward'
  | 'enemyAttack'
  | 'enemyDefense'
  | 'dodge'
  | 'playerAttack'
  | 'playerDamage'
  | 'dmgCoeff'
  | 'defCoeff'
  | 'critBonus';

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
  charStats?: Record<string, { hits: number; misses: number; totalTime: number }>;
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

export function isExtensionCatalogKind(value: unknown): value is ExtensionCatalogKind {
  return isStringIn(EXTENSION_CATALOG_KINDS, value);
}
export function isExtensionSourceType(value: unknown): value is ExtensionSourceType {
  return isStringIn(EXTENSION_SOURCE_TYPES, value);
}
export function isExtensionCatalogEntryStatus(value: unknown): value is ExtensionCatalogEntryStatus {
  return isStringIn(EXTENSION_CATALOG_ENTRY_STATUSES, value);
}
export function isExtensionCatalogInstallSupport(value: unknown): value is ExtensionCatalogInstallSupport {
  return isStringIn(EXTENSION_CATALOG_INSTALL_SUPPORTS, value);
}
export function isExtensionCatalogIssueStage(value: unknown): value is ExtensionCatalogIssueStage {
  return isStringIn(EXTENSION_CATALOG_ISSUE_STAGES, value);
}
export function isExtensionCatalogIssueSeverity(value: unknown): value is ExtensionCatalogIssueSeverity {
  return isStringIn(EXTENSION_CATALOG_ISSUE_SEVERITIES, value);
}
export function isExtensionCatalogIssueFallback(value: unknown): value is ExtensionCatalogIssueFallback {
  return isStringIn(EXTENSION_CATALOG_ISSUE_FALLBACKS, value);
}
export function isExtensionSourceSyncStatus(value: unknown): value is ExtensionSourceSyncStatus {
  return isStringIn(EXTENSION_SOURCE_SYNC_STATUSES, value);
}
export function isExtensionCatalogDuplicateRecommendationReason(
  value: unknown,
): value is ExtensionCatalogDuplicateRecommendationReason {
  return isStringIn(EXTENSION_CATALOG_DUPLICATE_RECOMMENDATION_REASONS, value);
}
export function isModPermission(value: unknown): value is ModPermission {
  return isStringIn(MOD_PERMISSIONS, value);
}
export function normalizeModPermissions(value: unknown): ModPermission[] {
  if (!Array.isArray(value)) return [];
  return unique(value.filter(isModPermission));
}
export function isModEventName(value: unknown): value is ModEventName {
  return isStringIn(MOD_EVENT_NAMES, value);
}
export function isModRuleId(value: unknown): value is ModRuleId {
  return isStringIn(MOD_RULE_IDS, value);
}
export function isModRuleValue(ruleId: ModRuleId, value: unknown): value is ModRuleValue {
  return (ruleId === 'game.baseHp' || ruleId === 'game.baseLives')
    && typeof value === 'number'
    && Number.isFinite(value);
}
export function isModPanelLocation(value: unknown): value is ModPanelLocation {
  return isStringIn(MOD_PANEL_LOCATIONS, value);
}
export function isModPanel(value: unknown): value is ModPanel {
  if (!isRecord(value)) return false;
  return isNonEmptyString(value.id) && isModPanelLocation(value.location) && typeof value.html === 'string';
}
export function isModModeDefinition(value: unknown): value is ModModeDefinition {
  if (!isRecord(value)) return false;
  return isNonEmptyString(value.id)
    && isNonEmptyString(value.label)
    && typeof value.icon === 'string'
    && isStringIn(MOD_MODE_GROUPS, value.group)
    && typeof value.html === 'string';
}
export function isModUserSettingKey(value: unknown): value is keyof UserSettings {
  return isStringIn(MOD_USER_SETTING_KEYS, value);
}
export function isModUserSettingValue<K extends keyof UserSettings>(
  key: K,
  value: unknown,
): value is UserSettings[K] {
  switch (key) {
    case 'speedUnit':
      return isStringIn(['wpm', 'cpm', 'cps'] as const, value);
    case 'cursorStyle':
      return isStringIn(['underline', 'block', 'line'] as const, value);
    case 'cursorSmooth':
      return isStringIn(['smooth', 'instant'] as const, value);
    case 'textDisplay':
      return isStringIn(['block', 'running'] as const, value);
    case 'interfaceDensity':
      return isStringIn(['compact', 'default', 'comfortable'] as const, value);
    case 'keyboardPosition':
      return isStringIn(['bottom', 'below-text'] as const, value);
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

export function normalizeModWords(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return unique(value.filter((entry): entry is string => isNonEmptyString(entry)).map(entry => entry.trim()));
}
export function isModLesson(value: unknown): value is Lesson {
  if (!isRecord(value)) return false;
  return isNonEmptyString(value.id)
    && isNonEmptyString(value.name)
    && Array.isArray(value.keys)
    && value.keys.every(key => typeof key === 'string');
}
export function normalizeModLessons(value: unknown): Lesson[] {
  return Array.isArray(value) ? value.filter(isModLesson) : [];
}
export function isModInterfaceLocaleDefinition(value: unknown): value is AddonInterfaceLocaleDefinition {
  if (!isRecord(value)) return false;
  return isNonEmptyString(value.id)
    && isNonEmptyString(value.label)
    && isNonEmptyString(value.nativeLabel)
    && isRecord(value.dictionary);
}
export function isModGameAchievementDefinition(value: unknown): value is GameAchievementDefinition {
  if (!isRecord(value)) return false;
  return isNonEmptyString(value.id)
    && isNonEmptyString(value.name)
    && isNonEmptyString(value.description)
    && isNonEmptyString(value.category)
    && (
      value.conditions === undefined
      || (Array.isArray(value.conditions)
        && value.conditions.every(condition => isRecord(condition) && isNonEmptyString(condition.type)))
    );
}
export function isModGameItemDefinition(value: unknown): value is GameItemDefinition {
  if (!isRecord(value)) return false;
  return isNonEmptyString(value.id)
    && isNonEmptyString(value.name)
    && isNonEmptyString(value.shortName)
    && isNonEmptyString(value.description)
    && isOneOf([1, 2, 3] as const, value.rarity)
    && value.slotType === 'trinket'
    && typeof value.icon === 'string'
    && isOneOf(['simple', 'durable'] as const, value.rewardKind)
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

export function normalizeThemeOptionalString(value: unknown) {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}
export function normalizeThemeStringArray(value: unknown) {
  if (!Array.isArray(value)) return undefined;
  const normalized = value
    .filter((entry): entry is string => typeof entry === 'string')
    .map(entry => entry.trim())
    .filter(Boolean);
  return normalized.length > 0 ? normalized : undefined;
}
export function normalizeThemeStringRecord(value: unknown) {
  if (!isRecord(value)) return undefined;
  const entries = Object.entries(value)
    .filter(([, entryValue]) => typeof entryValue === 'string')
    .map(([key, entryValue]) => [key.trim(), (entryValue as string).trim()] as const)
    .filter(([key, entryValue]) => key.length > 0 && entryValue.length > 0);
  return entries.length > 0 ? Object.fromEntries(entries) : undefined;
}
export function normalizeThemeColors(value: unknown): CustomThemeColors | undefined {
  if (!isRecord(value)) return undefined;
  const bg = normalizeThemeOptionalString(value.bg);
  const surface = normalizeThemeOptionalString(value.surface);
  const surface2 = normalizeThemeOptionalString(value.surface2);
  const text = normalizeThemeOptionalString(value.text);
  const subtext = normalizeThemeOptionalString(value.subtext);
  const accent = normalizeThemeOptionalString(value.accent);
  const green = normalizeThemeOptionalString(value.green);
  const red = normalizeThemeOptionalString(value.red);
  const yellow = normalizeThemeOptionalString(value.yellow);
  if (!bg || !surface || !surface2 || !text || !subtext || !accent || !green || !red || !yellow) return undefined;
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
export function hasThemeStyleContent(style: ThemeStyleDefinition) {
  return Boolean(
    style.colors
    || style.css
    || style.scss
    || (style.variables && Object.keys(style.variables).length > 0)
    || (style.bodyClasses && style.bodyClasses.length > 0)
    || (style.rootClasses && style.rootClasses.length > 0)
    || (style.bodyAttributes && Object.keys(style.bodyAttributes).length > 0)
    || (style.rootAttributes && Object.keys(style.rootAttributes).length > 0),
  );
}
export function isExtensionCatalogEntryBlocked(entry: ExtensionCatalogEntry) {
  return entry.status === 'invalid'
    || entry.status === 'source-disabled'
    || entry.status === 'source-error'
    || entry.status === 'incompatible'
    || entry.installSupport !== 'direct'
    || entry.issues.some(issue => issue.fallback === 'blocked-install');
}
export function canInstallExtensionCatalogEntry(entry: ExtensionCatalogEntry) {
  return !isExtensionCatalogEntryBlocked(entry) && entry.status !== 'installed';
}
export function getExtensionCatalogEntryBlockReason(entry: ExtensionCatalogEntry) {
  const blockingIssue = entry.issues.find(issue => issue.fallback === 'blocked-install' || issue.severity === 'error');
  if (blockingIssue) return blockingIssue.message;
  if (entry.status === 'invalid') return entry.lastError ?? 'Catalog entry is invalid.';
  if (entry.status === 'source-disabled') return 'Extension source is disabled.';
  if (entry.status === 'source-error') return entry.lastError ?? 'Extension source is not synchronized.';
  if (entry.status === 'incompatible') return 'Catalog entry is not compatible with this app version.';
  if (entry.installSupport !== 'direct') return 'Catalog entry requires manual installation.';
  return undefined;
}
export function hasExtensionCatalogAttention(entry: ExtensionCatalogEntry) {
  return entry.status === 'incompatible'
    || entry.status === 'invalid'
    || entry.status === 'source-disabled'
    || entry.status === 'source-error'
    || entry.installSupport === 'manual'
    || entry.issues.length > 0
    || entry.duplicateRecommendationReason !== undefined
    || entry.duplicateSourceIds.length > 0;
}

function isStringIn<T extends readonly string[]>(values: T, value: unknown): value is T[number] {
  return typeof value === 'string' && values.includes(value);
}
function isOneOf<T extends readonly unknown[]>(values: T, value: unknown): value is T[number] {
  return values.includes(value);
}
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}
function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}
function isOptionalNumber(value: unknown): value is number | undefined {
  return value === undefined || isFiniteNumber(value);
}
function unique<T>(values: T[]) {
  return [...new Set(values)];
}
function isGameItemEffect(value: unknown): value is GameItemEffect {
  if (!isRecord(value)) return false;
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
  ] as const, value.kind)
    && isFiniteNumber(value.value)
    && isStringIn(['flat', 'percent', 'seconds'] as const, value.unit)
    && typeof value.description === 'string';
}
function isDurabilityRules(value: unknown): value is GameDurabilityRules {
  if (!isRecord(value)) return false;
  return isFiniteNumber(value.normalPass)
    && isFiniteNumber(value.normalFail)
    && isFiniteNumber(value.bossPass)
    && isFiniteNumber(value.bossFail);
}
