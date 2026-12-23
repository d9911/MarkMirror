# MarkMirror

<img src="../src/img/logoMarkMirror.svg" alt="MarkMirror" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES_modules-f7df1e?logo=javascript&logoColor=f7df1e)
![CodeMirror 6](https://img.shields.io/badge/CodeMirror-6-d30707?logo=codemirror&logoColor=white)
![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a96bff?logo=webgl&logoColor=white)
![App PWA](https://img.shields.io/badge/App-PWA-5a0fc8?logo=pwa&logoColor=white)
![Requests to other sites 0](https://img.shields.io/badge/Requests_to_other_sites-0-23c48e)
![Build none](https://img.shields.io/badge/Build-none-23c48e)
![Languages EN, RU, ES](https://img.shields.io/badge/Languages-EN%2C_RU%2C_ES-3d9bff)
![Themes dark, light](https://img.shields.io/badge/Themes-dark%2C_light-ff4d6d)
![Your text stays in the browser](https://img.shields.io/badge/Your_text-stays_in_the_browser-ffb52e)
[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](../LICENSE)
[![Check](https://github.com/d9911/MarkMirror/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/MarkMirror/actions/workflows/check.yml)

Markdown-редактор с двумя сторонами: слева вы пишете, справа отражается готовая страница.

Калейдоскоп наверху сложен из вашего текста: заголовки, списки, цитаты, код и ссылки добавляют стекло пяти разных цветов.

**Сайт:** [mark-mirror.d9911.org](https://mark-mirror.d9911.org/)

![Текст набирается, и каждый новый элемент добавляет свой цвет в калейдоскоп](demo.gif)

## Возможности

- Показывает готовую страницу, пока вы пишете. У каждого элемента один цвет по обе стороны зеркала.
- Открывает файлы `.md` и `.txt`, сохраняет Markdown или готовую страницу HTML со стилями.
- Ищет и заменяет: регулярные выражения с группами, целые слова, регистр букв и режим «по одному» с решением для каждого совпадения.
- Считает строки, слова, заголовки, пункты списков, цитаты, код, ссылки, картинки и задачи.
- Показывает страницу в ширину телефона, прокручивает обе стороны вместе, меняет масштаб превью от 50 до 200%.
- Работает на русском, английском и испанском, в тёмной и светлой теме.
- Хранит текст в браузере и никуда его не отправляет. Устанавливается как приложение и после первого открытия работает без интернета.
- Есть сочетания клавиш для файлов, поиска, справки и статистики; список открывает F1.
- Калейдоскоп стоит неподвижно, если в системе включено уменьшение движения.

## Скриншоты

| Три языка, две темы |
| --- |
| ![Три языка, две темы](screenshot.png) |

| Английский, тёмная | Русский, светлая | Испанский, превью |
| --- | --- | --- |
| ![Телефон: Английский, тёмная](phone-1.png) | ![Телефон: Русский, светлая](phone-2.png) | ![Телефон: Испанский, превью](phone-3.png) |

## Технологии

Без фреймворка и без сборки: браузер загружает те же файлы, что лежат в репозитории. Все библиотеки и шрифты хранятся рядом с кодом, **0 запросов к чужим сайтам**.

```mermaid
flowchart LR
  text["Ваш текст"] --> parser["Парсер"]
  parser --> clean["DOMPurify"]
  clean --> page["Готовая страница"]
  page --> file["Файл .html"]
  text --> count["Подсчёт элементов"]
  count --> glass{{"Пять цветов стекла"}}
  glass --> kaleidoscope["Калейдоскоп"]
```

Один текст идёт двумя путями: в страницу и в стекло.

### Цвета стёкол

| Стекло | Markdown | Что это |
| --- | --- | --- |
| ![Glass Ruby](https://img.shields.io/badge/Glass-Ruby-ff4d6d) | `# ` | заголовки |
| ![Glass Amber](https://img.shields.io/badge/Glass-Amber-ffb52e) | `- ` `1. ` | списки |
| ![Glass Leaf](https://img.shields.io/badge/Glass-Leaf-23c48e) | `> ` | цитаты |
| ![Glass Sky](https://img.shields.io/badge/Glass-Sky-3d9bff) | `` ` `` ```` ``` ```` | код |
| ![Glass Violet](https://img.shields.io/badge/Glass-Violet-a96bff) | `[ ]( )` | ссылки и картинки |

Чем больше в тексте элементов одного вида, тем больше осколков его цвета. Доля растёт как квадратный корень из количества, поэтому одну цитату видно и рядом с сотней пунктов списка.

### Из чего сделано

| Технология | Что делает здесь | Код |
| --- | --- | --- |
| ![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a96bff?logo=webgl&logoColor=white) | Рисует стекло: осколки Вороного, тёмная оправа между ними и освещённая сторона у каждого. | [shader.js](../src/features/kaleidoscope/ui/shader.js) |
| ![Mirrors 12 sectors](https://img.shields.io/badge/Mirrors-12_sectors-ff4d6d) | Складывает картинку в двенадцать зеркальных секторов вокруг слова. Не больше 24 кадров в секунду, за пределами экрана полная остановка. | [kaleidoscope.js](../src/features/kaleidoscope/ui/kaleidoscope.js) |
| ![Glass √ count](https://img.shields.io/badge/Glass-%E2%88%9A_count-ffb52e) | Считает элементы текста и превращает их в доли пяти цветов. | [markdown-elements.js](../src/shared/markdown-elements.js) |
| ![CodeMirror 6](https://img.shields.io/badge/CodeMirror-6-d30707?logo=codemirror&logoColor=white) | Редактор с номерами строк, сворачиванием и подсказками. Если он не загрузился, его заменяет простое поле. | [markdown-editor.js](../src/features/editor/markdown-editor.js) |
| ![Markdown own parser + Marked 9](https://img.shields.io/badge/Markdown-own_parser_%2B_Marked_9-3d9bff?logo=markdown&logoColor=white) | Превращает Markdown в HTML; в настройках можно переключиться на Marked.js. | [markdown-parser.js](../src/features/preview/domain/markdown-parser.js) |
| ![DOMPurify 3.5.2](https://img.shields.io/badge/DOMPurify-3.5.2-23c48e) | Очищает готовую страницу, чтобы код, спрятанный в чужом файле, не выполнился. | [preview-panel.js](../src/features/preview/ui/preview-panel.js) |
| ![CSS mirrored corners](https://img.shields.io/badge/CSS-mirrored_corners-663399?logo=css&logoColor=white) | Кнопки и панели справа повторяют формы слева зеркально. | [base.css](../src/app/styles/base.css) |
| ![PWA offline](https://img.shields.io/badge/PWA-offline-5a0fc8?logo=pwa&logoColor=white) | Service worker хранит файлы сайта, а тест проверяет, что список полный. | [sw.js](../sw.js) |
| ![i18n EN, RU, ES](https://img.shields.io/badge/i18n-EN%2C_RU%2C_ES-125cb8) | Один маленький модуль и три словаря; тест сравнивает их ключи. | [index.js](../src/shared/i18n/index.js) |
| ![Fonts Unbounded, Onest, Martian Mono](https://img.shields.io/badge/Fonts-Unbounded%2C_Onest%2C_Martian_Mono-4285f4?logo=googlefonts&logoColor=white) | У слова, интерфейса и исходного текста свои шрифты; в двух последних есть латиница и кириллица. | [fonts.css](../src/fonts/fonts.css) |
| ![GitHub Actions check](https://img.shields.io/badge/GitHub_Actions-check-2088ff?logo=githubactions&logoColor=white) | При каждом пуше проверяет синтаксис, ссылки на файлы и тесты. | [check.yml](../.github/workflows/check.yml) |
| ![Cloudflare static](https://img.shields.io/badge/Cloudflare-static-f38020?logo=cloudflare&logoColor=white) | Раздаёт файлы как есть, серверного кода нет. | [wrangler.jsonc](../wrangler.jsonc) |

### Сколько весит сайт

![Свой JavaScript 181,4 КБ → 52,0 КБ gzip](https://img.shields.io/badge/%D0%A1%D0%B2%D0%BE%D0%B9_JavaScript-181%2C4_%D0%9A%D0%91_%E2%86%92_52%2C0_%D0%9A%D0%91_gzip-f7df1e?logo=javascript&logoColor=f7df1e)
![Библиотеки 807,1 КБ → 275,6 КБ gzip](https://img.shields.io/badge/%D0%91%D0%B8%D0%B1%D0%BB%D0%B8%D0%BE%D1%82%D0%B5%D0%BA%D0%B8-807%2C1_%D0%9A%D0%91_%E2%86%92_275%2C6_%D0%9A%D0%91_gzip-d30707)
![CSS 25,8 КБ → 8,7 КБ gzip](https://img.shields.io/badge/CSS-25%2C8_%D0%9A%D0%91_%E2%86%92_8%2C7_%D0%9A%D0%91_gzip-663399?logo=css&logoColor=white)
![Шрифты 156,2 КБ](https://img.shields.io/badge/%D0%A8%D1%80%D0%B8%D1%84%D1%82%D1%8B-156%2C2_%D0%9A%D0%91-4285f4?logo=googlefonts&logoColor=white)

Измерено по файлам сайта 23 декабря 2026, каждый файл сжат отдельно в gzip.

## Запуск локально

Страница состоит из ES-модулей, поэтому ей нужен HTTP-сервер: открыть файл напрямую не получится. С Node.js 22 или новее:

```bash
npm run dev     # Wrangler с боевыми заголовками
npm run check   # синтаксис и ссылки на локальные файлы
npm test        # тесты
```

Без Node.js запустите `python3 -m http.server 8000` и откройте [http://localhost:8000](http://localhost:8000).

## Структура

```text
wrangler.jsonc        настройки публикации в Cloudflare
index.html            разметка и метаданные
sw.js                 кэш; лежит в корне, чтобы обслуживать весь сайт
src/                  код приложения
  app/                точка входа, которая соединяет функции, общие стили, пример и справка
  features/
    kaleidoscope/     фон: количество элементов → стекло
    editor/           CodeMirror, простой редактор, кнопки под текстом
    preview/          парсер Markdown и превью: domain → ui
    search-replace/   поиск и замена
    analytics/        статистика вашей работы
    pwa/              установка и обновления
    language/         меню языков
    theme/            тёмная и светлая темы
    scrollbar/        полоса прокрутки
    design-prompt/    описание дизайна
  shared/             переводы, файлы, хранилище, сообщения
  vendor/             сборка CodeMirror, Marked, DOMPurify, Highlight.js
  fonts/              Unbounded, Onest, Martian Mono (SIL OFL 1.1)
  img/                иконки
tools/codemirror/     собирает src/vendor/codemirror.js
```

Если файл добавлен или удалён, обновите список в `sw.js` (тест напомнит). После любых изменений поднимите `CACHE_NAME`, иначе у посетителей останется старая версия.

В `docs/archive/` хранятся файлы, которые сайт больше не использует; они не публикуются.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Код распространяется по GNU General Public License v3 с дополнительными условиями автора в конце файла: публиковать копии и использовать проект коммерчески можно только с письменного разрешения. Полный текст в файле [LICENSE](../LICENSE).

У шрифтов и библиотек свои свободные лицензии, каждая открывается по нажатию на значок.

[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](../LICENSE)
[![Unbounded OFL-1.1](https://img.shields.io/badge/Unbounded-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/unbounded-LICENSE.txt)
[![Onest OFL-1.1](https://img.shields.io/badge/Onest-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/onest-LICENSE.txt)
[![Martian Mono OFL-1.1](https://img.shields.io/badge/Martian_Mono-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/martian-mono-LICENSE.txt)
[![CodeMirror MIT](https://img.shields.io/badge/CodeMirror-MIT-3da639?logo=opensourceinitiative&logoColor=white)](https://github.com/codemirror/dev/blob/main/LICENSE)
[![Marked MIT](https://img.shields.io/badge/Marked-MIT-3da639?logo=opensourceinitiative&logoColor=white)](../src/vendor/libs/marked-LICENSE.md)
[![DOMPurify Apache-2.0 or MPL-2.0](https://img.shields.io/badge/DOMPurify-Apache--2.0_or_MPL--2.0-3da639?logo=opensourceinitiative&logoColor=white)](../src/vendor/libs/dompurify-LICENSE.txt)
[![Highlight.js BSD-3-Clause](https://img.shields.io/badge/Highlight.js-BSD--3--Clause-3da639?logo=opensourceinitiative&logoColor=white)](../src/vendor/highlight/LICENSE.txt)
