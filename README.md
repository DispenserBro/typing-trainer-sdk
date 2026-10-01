# Typing Trainer SDK

SDK помогает авторам дополнений собирать аддоны, моды, темы и публичные источники расширений для `Typing Trainer` без копирования внутренних файлов приложения.

Если коротко: берёте пример из `examples/`, меняете manifest и ресурсы под свой пакет, проверяете структуру через SDK и публикуете результат в своём репозитории.

## Что можно сделать

- Создать content addon: словари, уроки, предметы, достижения, темы и переводы без JavaScript-кода.
- Создать scripted mod: CommonJS entry-файл, который получает `api` приложения и может менять поведение тренажёра.
- Собрать тему оформления как отдельный package entry.
- Подготовить source catalog: публичный источник расширений с `manifest.json`, `addons.json`, `mods.json`, `themes.json` и папками пакетов.
- Проверить пакет до публикации, чтобы приложение смогло установить его без ручной правки.

## Установка

Пока SDK распространяется как отдельный git-репозиторий. Подключайте его в проекте своего расширения так:

```bash
npm install github:OWNER/typing-trainer-sdk#v0.1.0
```

Для локальной разработки самого SDK:

```bash
npm install
npm run smoke
```

`npm run smoke` собирает SDK и проверяет root entrypoint, browser-safe экспорты и Node-only helper.

## Как начать с примера

В папке `examples/` лежат два стартовых варианта:

- `addon-template.json` — готовый content addon с ресурсами.
- `hardcore-mode-example/` — scripted mod с `manifest.json`, `index.js` и локалями.

Самый быстрый путь:

1. Скопируйте подходящий пример в свой репозиторий расширения.
2. Поменяйте `id`, `name`, `version`, `description`, `author` и ресурсы.
3. Для мода оставьте entry-файл в формате CommonJS:

```js
module.exports = function (api) {
  api.log.info('My mod loaded');
};
```

4. Проверьте, что в `permissions` указаны только те возможности, которыми мод реально пользуется.
5. Установите пакет в приложении через страницу «Аддоны и модификации».

## Как сделать content addon

Content addon подходит, когда нужно добавить данные без скриптов: слова, practice packs, уроки, предметы, достижения, темы и локализации.

Минимальная структура одного JSON-файла:

```json
{
  "manifestVersion": 1,
  "id": "my-words-pack",
  "name": "My Words Pack",
  "version": "1.0.0",
  "description": "Набор слов и уроков для тренировки.",
  "author": "you",
  "minAppVersion": "2.3.0",
  "type": "content",
  "resources": {
    "words": [
      {
        "lang": "en",
        "words": ["function", "variable", "runtime"]
      }
    ]
  }
}
```

Для ручной установки в приложении такой addon может быть одним JSON-файлом. Для публикации в source catalog SDK упакует его в папку entry с собственным `manifest.json`.

## Как сделать scripted mod

Мод нужен, если вы хотите менять поведение приложения: добавлять режимы, подключаться к событиям, менять правила, инжектить UI или регистрировать игровые сущности через API.

Папка мода обычно выглядит так:

```text
my-mod/
  manifest.json
  index.js
  locales/
    de.json
```

`manifest.json`:

```json
{
  "manifestVersion": 1,
  "id": "my-mod",
  "name": "My Mod",
  "version": "1.0.0",
  "description": "Небольшой мод для Typing Trainer.",
  "author": "you",
  "minAppVersion": "2.3.0",
  "type": "mod",
  "entry": "index.js",
  "permissions": ["events", "ui", "i18n"]
}
```

`index.js`:

```js
module.exports = function (api) {
  api.events.on('sessionFinish', function (data) {
    api.log.info('Session finished: ' + data.entry.wpm + ' WPM');
  });

  api.ui.registerPanel({
    id: 'my-mod-panel',
    location: 'page-top',
    html: '<strong>My Mod is active</strong>',
  });
};
```

Runtime-файл мода не должен импортировать `@typing-trainer/sdk`. SDK нужен для сборки, типизации и проверки пакета, а в приложение попадает готовый CommonJS entry.

## Как собрать source catalog

Source catalog нужен, если вы хотите опубликовать набор расширений как подключаемый источник. Итоговая структура выглядит так:

```text
manifest.json
addons.json
mods.json
themes.json
my-addon/
  manifest.json
my-mod/
  manifest.json
  index.js
```

Пример сборки одного мода в библиотеку источника:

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
module.exports = function (api) {
  api.ui.registerPanel({
    id: 'focus-panel',
    location: 'page-top',
    html: '<b>Focus mode</b>',
  });
};
`,
  readmeMarkdown: '# Focus Mode',
});

writeLibraryEntry('public-library', entry, { overwrite: true });
```

Этот код создаст папку `public-library/focus-mode/`, запишет `manifest.json` и `index.js`, а также добавит `focus-mode` в `public-library/mods.json`.

Для других типов entry используйте похожие helpers:

- `createAddonLibraryEntry`
- `createModLibraryEntry`
- `createThemeLibraryEntry`

Если нужно собрать весь источник сразу в памяти, используйте `createExtensionSourcePackage`:

```ts
import {
  assertInstallableExtensionSourcePackage,
  createExtensionSourcePackage,
} from '@typing-trainer/sdk';

const pkg = createExtensionSourcePackage({
  manifest: {
    id: 'my-extension-source',
    name: 'My Extension Source',
    version: '1.0.0',
    description: 'Публичный источник расширений.',
    author: 'you',
  },
  mods: [
    {
      manifest: {
        manifestVersion: 1,
        id: 'focus-mode',
        name: 'Focus Mode',
        version: '1.0.0',
        type: 'mod',
        entry: 'index.js',
        permissions: ['ui'],
      },
      entrySource: 'module.exports = function (api) { api.log.info("loaded"); };',
    },
  ],
});

assertInstallableExtensionSourcePackage(pkg);
```

`pkg.files` после этого можно записать на диск, отправить в CI или опубликовать как статические файлы.

## Как выбрать permissions

Permissions показывают приложению, какие части API нужны моду. Держите список минимальным: так проще понимать поведение мода и искать проблемы.

Основные permissions:

- `sections` — включение и отключение разделов сайдбара.
- `settings` — переопределение пользовательских настроек.
- `items` — добавление, удаление и замена предметов.
- `achievements` — добавление, удаление и замена достижений.
- `rules` — изменение игровых правил.
- `events` — подписка на события приложения.
- `words` — изменение пула слов.
- `lessons` — изменение уроков.
- `ui` — CSS, пользовательские панели и визуальные вставки.
- `modes` — регистрация новых режимов и страниц.
- `i18n` — переводы через `api.i18n` или файлы `locales/*.json`, `locales/*.po`, `i18n/*.json`, `i18n/*.po`.

`api.log` доступен всегда и не требует отдельного permission.

## Как проверить пакет перед публикацией

Для SDK:

```bash
npm run build
npm run smoke
npm pack --dry-run
```

Для своего source catalog:

```ts
import {
  assertInstallableExtensionSourcePackage,
  validateExtensionSourcePackage,
} from '@typing-trainer/sdk';

const result = validateExtensionSourcePackage(pkg);
if (!result.ok) {
  console.error(result.issues);
  process.exit(1);
}

assertInstallableExtensionSourcePackage(pkg);
```

Проверка ловит типовые ошибки: отсутствующий `manifest.json`, сломанные списки `addons.json`/`mods.json`/`themes.json`, неправильные пути файлов, некорректные `manifest.files` и runtime-импорты SDK в entry-файле мода.

## Какие entry points использовать

Root entrypoint подходит для build tools, CI и browser/bundler-сценариев:

```ts
import {
  defineAddonManifest,
  defineModManifest,
  defineThemeManifest,
  createAddonLibraryEntry,
  createModLibraryEntry,
  createThemeLibraryEntry,
  createExtensionSourcePackage,
} from '@typing-trainer/sdk';
```

Node-only helper для записи файлов вынесен отдельно:

```ts
import { writeLibraryEntry } from '@typing-trainer/sdk/node';
```

Не импортируйте `@typing-trainer/sdk/node` в код, который должен выполняться в браузере или внутри runtime entry мода.

## Что публиковать

Для отдельного мода или аддона достаточно папки/файла, который устанавливается вручную через приложение.

Для публичного источника расширений публикуйте source catalog как статические файлы:

```text
manifest.json
addons.json
mods.json
themes.json
*/manifest.json
*/index.js
*/README.md
*/card.md
*/locales/*.json
```

SDK не привязан к рабочей копии приложения и не читает исходники `typing-trainer`. Это специально: автор расширения может держать SDK и свои пакеты в отдельном публичном git-репозитории.
