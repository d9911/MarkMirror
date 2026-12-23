# MarkMirror

<img src="src/img/logoMarkMirror.svg" alt="MarkMirror" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES_modules-f7df1e?logo=javascript&logoColor=f7df1e)
![CodeMirror 6](https://img.shields.io/badge/CodeMirror-6-d30707?logo=codemirror&logoColor=white)
![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a96bff?logo=webgl&logoColor=white)
![App PWA](https://img.shields.io/badge/App-PWA-5a0fc8?logo=pwa&logoColor=white)
![Requests to other sites 0](https://img.shields.io/badge/Requests_to_other_sites-0-23c48e)
![Build none](https://img.shields.io/badge/Build-none-23c48e)
![Languages EN, RU, ES](https://img.shields.io/badge/Languages-EN%2C_RU%2C_ES-3d9bff)
![Themes dark, light](https://img.shields.io/badge/Themes-dark%2C_light-ff4d6d)
![Your text stays in the browser](https://img.shields.io/badge/Your_text-stays_in_the_browser-ffb52e)
[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](LICENSE)
[![Check](https://github.com/d9911/MarkMirror/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/MarkMirror/actions/workflows/check.yml)

A Markdown editor with two sides: you write on the left, and the finished page is reflected on the right.

The kaleidoscope above is made of your text: headings, lists, quotes, code and links add glass of five different colours.

**Live:** [mark-mirror.d9911.org](https://mark-mirror.d9911.org/)

![A text is typed, and every new element adds its colour to the kaleidoscope](docs/demo.gif)

## Features

- Shows the finished page while you type. Every element has the same colour on both sides of the mirror.
- Opens `.md` and `.txt` files, saves Markdown or a ready HTML page with styles.
- Searches and replaces: regular expressions with groups, whole words, letter case, and step by step with a decision on every match.
- Counts lines, words, headings, list items, quotes, code, links, images and tasks.
- Shows the page in the width of a phone, scrolls both sides together, zooms the preview from 50 to 200%.
- Works in English, Russian and Spanish, in a dark and a light theme.
- Saves the text in the browser and does not send it anywhere. Installs as an app and opens without the internet after the first visit.
- Has keyboard shortcuts for files, search, help and statistics; F1 opens the list.
- Keeps the kaleidoscope still when the system asks for reduced motion.

## Screenshots

| Three languages, two themes |
| --- |
| ![Three languages, two themes](docs/screenshot.png) |

| English, dark | Russian, light | Spanish, preview |
| --- | --- | --- |
| ![Phone: English, dark](docs/phone-1.png) | ![Phone: Russian, light](docs/phone-2.png) | ![Phone: Spanish, preview](docs/phone-3.png) |

## Technologies

No framework and no build step: the browser loads the same files that you see in the repository. All libraries and fonts lie next to the code, **0 requests to other sites**.

```mermaid
flowchart LR
  text["Your text"] --> parser["Parser"]
  parser --> clean["DOMPurify"]
  clean --> page["Finished page"]
  page --> file["File .html"]
  text --> count["Count of elements"]
  count --> glass{{"Five colours of glass"}}
  glass --> kaleidoscope["Kaleidoscope"]
```

One text goes two ways: to the page and to the glass.

### Colours of the glass

| Glass | Markdown | Meaning |
| --- | --- | --- |
| ![Glass Ruby](https://img.shields.io/badge/Glass-Ruby-ff4d6d) | `# ` | headings |
| ![Glass Amber](https://img.shields.io/badge/Glass-Amber-ffb52e) | `- ` `1. ` | lists |
| ![Glass Leaf](https://img.shields.io/badge/Glass-Leaf-23c48e) | `> ` | quotes |
| ![Glass Sky](https://img.shields.io/badge/Glass-Sky-3d9bff) | `` ` `` ```` ``` ```` | code |
| ![Glass Violet](https://img.shields.io/badge/Glass-Violet-a96bff) | `[ ]( )` | links and images |

The more elements of one kind the text has, the more shards of its colour appear. The share grows with the square root of the number, so one quote is still visible next to a hundred list items.

### What it is made of

| Technology | What it does here | Code |
| --- | --- | --- |
| ![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a96bff?logo=webgl&logoColor=white) | Draws the glass: Voronoi shards with lead lines between them and a lit side on each. | [shader.js](src/features/kaleidoscope/ui/shader.js) |
| ![Mirrors 12 sectors](https://img.shields.io/badge/Mirrors-12_sectors-ff4d6d) | Folds the picture into twelve mirrored sectors around the word. At most 24 frames per second, a full stop outside the screen. | [kaleidoscope.js](src/features/kaleidoscope/ui/kaleidoscope.js) |
| ![Glass √ count](https://img.shields.io/badge/Glass-%E2%88%9A_count-ffb52e) | Counts the elements of the text and turns them into shares of the five colours. | [markdown-elements.js](src/shared/markdown-elements.js) |
| ![CodeMirror 6](https://img.shields.io/badge/CodeMirror-6-d30707?logo=codemirror&logoColor=white) | The editor with line numbers, folding and suggestions. If it cannot be loaded, a plain text field takes its place. | [markdown-editor.js](src/features/editor/markdown-editor.js) |
| ![Markdown own parser + Marked 9](https://img.shields.io/badge/Markdown-own_parser_%2B_Marked_9-3d9bff?logo=markdown&logoColor=white) | Turns Markdown into HTML; in the settings you can switch to Marked.js. | [markdown-parser.js](src/features/preview/domain/markdown-parser.js) |
| ![DOMPurify 3.5.2](https://img.shields.io/badge/DOMPurify-3.5.2-23c48e) | Cleans the finished page, so code hidden in someone else’s file does not run. | [preview-panel.js](src/features/preview/ui/preview-panel.js) |
| ![CSS mirrored corners](https://img.shields.io/badge/CSS-mirrored_corners-663399?logo=css&logoColor=white) | Buttons and panels on the right mirror the shapes on the left. | [base.css](src/app/styles/base.css) |
| ![PWA offline](https://img.shields.io/badge/PWA-offline-5a0fc8?logo=pwa&logoColor=white) | A service worker keeps the files of the site, a test checks that its list is complete. | [sw.js](sw.js) |
| ![i18n EN, RU, ES](https://img.shields.io/badge/i18n-EN%2C_RU%2C_ES-125cb8) | One small module and three dictionaries; a test compares their keys. | [index.js](src/shared/i18n/index.js) |
| ![Fonts Unbounded, Onest, Martian Mono](https://img.shields.io/badge/Fonts-Unbounded%2C_Onest%2C_Martian_Mono-4285f4?logo=googlefonts&logoColor=white) | The word, the interface and the source text each have their own font; the last two cover Latin and Cyrillic. | [fonts.css](src/fonts/fonts.css) |
| ![GitHub Actions check](https://img.shields.io/badge/GitHub_Actions-check-2088ff?logo=githubactions&logoColor=white) | Checks syntax, file links and tests on every push. | [check.yml](.github/workflows/check.yml) |
| ![Cloudflare static](https://img.shields.io/badge/Cloudflare-static-f38020?logo=cloudflare&logoColor=white) | Serves the files as they are; there is no server code. | [wrangler.jsonc](wrangler.jsonc) |

### Size of the site

![Own JavaScript 181.4 KB → 52.0 KB gzip](https://img.shields.io/badge/Own_JavaScript-181.4_KB_%E2%86%92_52.0_KB_gzip-f7df1e?logo=javascript&logoColor=f7df1e)
![Libraries 807.1 KB → 275.6 KB gzip](https://img.shields.io/badge/Libraries-807.1_KB_%E2%86%92_275.6_KB_gzip-d30707)
![CSS 25.8 KB → 8.7 KB gzip](https://img.shields.io/badge/CSS-25.8_KB_%E2%86%92_8.7_KB_gzip-663399?logo=css&logoColor=white)
![Fonts 156.2 KB](https://img.shields.io/badge/Fonts-156.2_KB-4285f4?logo=googlefonts&logoColor=white)

Measured on the files of the site, 23 December 2026; each file compressed separately with gzip.

## Run locally

The page is made of ES modules, so it needs an HTTP server; opening the file directly does not work. With Node.js 22 or later:

```bash
npm run dev     # Wrangler with the production headers
npm run check   # syntax and local file references
npm test        # tests
```

Without Node.js, run `python3 -m http.server 8000` and open [http://localhost:8000](http://localhost:8000).

## Structure

```text
wrangler.jsonc        Cloudflare deployment settings
index.html            markup and metadata
sw.js                 cache; it must stay in the root to serve the whole site
src/                  application code
  app/                entry point that connects the features, global styles, sample text and help
  features/
    kaleidoscope/     background: counts of elements → glass
    editor/           CodeMirror, simple editor, bar of buttons
    preview/          Markdown parser and preview: domain → ui
    search-replace/   search and replace
    analytics/        statistics of your work
    pwa/              installation and updates
    language/         language menu
    theme/            dark and light themes
    scrollbar/        page scrollbar
    design-prompt/    description of the design
  shared/             translations, files, storage, notices
  vendor/             CodeMirror bundle, Marked, DOMPurify, Highlight.js
  fonts/              Unbounded, Onest, Martian Mono (SIL OFL 1.1)
  img/                icons
tools/codemirror/     builds src/vendor/codemirror.js
```

When a file is added or removed, update the list in `sw.js` (a test will remind you). After any change raise `CACHE_NAME`: otherwise visitors keep the old version.

`docs/archive/` keeps files the site no longer uses; it is not published.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

The code is under the GNU General Public License v3 with additional terms of the author at the end of the file: publishing copies and commercial use need written permission. The complete text is in [LICENSE](LICENSE).

The fonts and libraries keep their own free licenses, each opens from its badge.

[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](LICENSE)
[![Unbounded OFL-1.1](https://img.shields.io/badge/Unbounded-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](src/fonts/unbounded-LICENSE.txt)
[![Onest OFL-1.1](https://img.shields.io/badge/Onest-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](src/fonts/onest-LICENSE.txt)
[![Martian Mono OFL-1.1](https://img.shields.io/badge/Martian_Mono-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](src/fonts/martian-mono-LICENSE.txt)
[![CodeMirror MIT](https://img.shields.io/badge/CodeMirror-MIT-3da639?logo=opensourceinitiative&logoColor=white)](https://github.com/codemirror/dev/blob/main/LICENSE)
[![Marked MIT](https://img.shields.io/badge/Marked-MIT-3da639?logo=opensourceinitiative&logoColor=white)](src/vendor/libs/marked-LICENSE.md)
[![DOMPurify Apache-2.0 or MPL-2.0](https://img.shields.io/badge/DOMPurify-Apache--2.0_or_MPL--2.0-3da639?logo=opensourceinitiative&logoColor=white)](src/vendor/libs/dompurify-LICENSE.txt)
[![Highlight.js BSD-3-Clause](https://img.shields.io/badge/Highlight.js-BSD--3--Clause-3da639?logo=opensourceinitiative&logoColor=white)](src/vendor/highlight/LICENSE.txt)
