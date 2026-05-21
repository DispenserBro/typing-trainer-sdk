# Typing Trainer SDK

Публичный SDK для авторов источников расширений, аддонов, модификаций и тем `Typing Trainer`.

SDK можно держать в отдельном git-репозитории и подключать в инструментах сборки авторов расширений. Он не импортирует исходники приложения и не требует рядом рабочую копию `typing-trainer`.

## Статус

- Формат пакета: TypeScript + CommonJS build.
- Публикация в npm не требуется для текущего этапа.
- Поддерживаемый способ распространения: публичный git-репозиторий с тегами релизов.
- Совместимость: версия `0.x` считается pre-1.0; breaking changes допускаются между minor-версиями и должны сопровождаться release notes.
- Root entrypoint `@typing-trainer/sdk` не экспортирует Node-only helpers.
- Node-only helper доступен только через `@typing-trainer/sdk/node`.

## Установка из git

```bash
npm install github:OWNER/typing-trainer-sdk#v0.1.0
```

Для локальной разработки SDK:

```bash
npm install
npm run smoke
```

`npm run smoke` собирает SDK, проверяет CJS/ESM imports, root entrypoint и Node-only helper.

## Примеры

Готовые стартовые пакеты лежат в `examples/`:

- `addon-template.json` — шаблон content addon;
- `hardcore-mode-example/` — пример scripted mod package с manifest, entry script и локалями.

## Entry points

```ts
import {
  defineModManifest,
  createModLibraryEntry,
  assertInstallableExtensionSourcePackage,
} from '@typing-trainer/sdk';
```

Root entrypoint подходит для build tools и browser/bundler-сценариев: он экспортирует contracts, builders, assertions и library helpers.

Для записи файлов используйте отдельный Node entrypoint:

```ts
import { writeLibraryEntry } from '@typing-trainer/sdk/node';
```

## Что экспортируется

- manifest constants и типы аддонов, модификаций, тем и источников расширений;
- закрытые списки catalog/source/status/issue/install-support значений;
- полный `ModAPI` contract приложения: sections, settings, items, achievements, rules, events, words, lessons, ui, modes, i18n и log;
- validators для Mod API payloads;
- builders для manifest-файлов;
- assertion helpers для ранней проверки данных в инструментах автора;
- helpers для сборки installable source package;
- Node helper `writeLibraryEntry` для записи addon/mod/theme entry в библиотеку источника.

## Source catalog layout

SDK helpers создают layout для источника расширений:

```text
manifest.json
addons.json
mods.json
themes.json
focus-mode/
  manifest.json
  index.js
  README.md
```

`manifest.json` описывает источник. `addons.json`, `mods.json` и `themes.json` содержат списки entry id. Каждый entry хранит собственный `manifest.json` и файлы пакета.

Это отличается от локальной ручной установки аддона в приложении, где content addon может быть одним JSON-файлом. В source catalog аддон, мод или тема всегда лежат как package entry внутри библиотеки источника.

## Пример: мод в библиотеку источника

```ts
import {
  createModLibraryEntry,
  defineModManifest,
} from '@typing-trainer/sdk';
import { writeLibraryEntry } from '@typing-trainer/sdk/node';

const entry = createModLibraryEntry({
  manifest: defineModManifest({
    manifestVersion: 1,
    id: 'focus-mode',
    name: 'Focus Mode',
    version: '1.0.0',
    type: 'mod',
    entry: 'index.js',
    permissions: ['ui'],
  }),
  entrySource: `
module.exports = function(api) {
  api.ui.registerPanel({ id: 'focus-panel', location: 'page-top', html: '<b>Focus</b>' });
};
`,
  readmeMarkdown: '# Focus Mode',
});

writeLibraryEntry('path/to/library', entry);
```

Этот helper создаст папку `focus-mode`, запишет `manifest.json` и `index.js`, а также добавит `focus-mode` в `mods.json`.

Для аддонов и тем есть такие же helpers:

- `createAddonLibraryEntry`
- `createThemeLibraryEntry`
- `createExtensionSourcePackage`

Перед публикацией source package запускайте:

```ts
assertInstallableExtensionSourcePackage(pkg);
```

Проверка подтверждает source layout, package lists, manifests, `manifest.files` и отсутствие runtime-импортов SDK в entry-файле мода.

## Permissions

Permission `i18n` разрешает оба способа добавления переводов:

- imperative API: `api.i18n.registerLocale(...)` и `api.i18n.registerLocales(...)`;
- declarative resources: `locales/*.json`, `locales/*.po`, `i18n/*.json`, `i18n/*.po`.

Если `i18n` не указан в manifest permissions, приложение не применяет locale resources мода.

## Runtime entry мода

Runtime-файл мода (`index.js`) не должен импортировать `@typing-trainer/sdk`. SDK нужен на этапе сборки пакета, а в приложение попадает готовый CommonJS entry:

```js
module.exports = function(api) {
  api.log.info('Mod started');
};
```

## Сборка SDK

```bash
npm install
npm run build
npm run smoke
npm pack --dry-run
```

SDK собирается только из собственных `devDependencies`; fallback на зависимости приложения не используется.
