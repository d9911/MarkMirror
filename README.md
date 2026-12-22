# MarkMirror

<img src="src/img/logoMarkMirror.svg" alt="MarkMirror" width="96">

[English](README.md) · [Русский](docs/README.ru.md) · [Español](docs/README.es.md)

![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![CodeMirror 6](https://img.shields.io/badge/CodeMirror-6-D30707)
![Marked 9.1.6](https://img.shields.io/badge/Marked-9.1.6-333333?logo=markdown&logoColor=white)
![DOMPurify 3.0.5](https://img.shields.io/badge/DOMPurify-3.0.5-1A73E8)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/MarkMirror/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/MarkMirror/actions/workflows/check.yml)

A Markdown editor with a live preview: text on the left, the finished page on the right.

**Live:** [mark-mirror.d9911.org](https://mark-mirror.d9911.org/)

![A list and a quote appear in the preview while they are typed](docs/demo.gif)

## Features

- Edits Markdown in CodeMirror and falls back to a simple editor if it cannot be loaded.
- Opens `.md` and `.txt` files and saves Markdown or HTML.
- Searches and replaces with regular expressions, whole words, and confirmation of every step.
- Shows statistics of the text and of your work with the document.
- Offers autocomplete, synchronized scrolling, and zoom of the preview.
- Saves the document in the browser. Installs as an app; the service worker caches the files of the site.

## Run locally

This is a static site made of ES modules, so it needs an HTTP server; opening the file directly does not work. With Node.js 22 or later:

```bash
npm run dev     # Wrangler with the production headers
npm run check   # syntax and local file references
```

Without Node.js, run `python3 -m http.server 8000` and open [http://localhost:8000](http://localhost:8000).

## Structure

```text
wrangler.jsonc        Cloudflare deployment settings
index.html            markup and metadata
sw.js                 cache; it must stay in the root to serve the whole site
src/                  application code
  app/                entry point that connects the features, global styles
  features/
    editor/           CodeMirror, simple editor, action bar
    preview/          Markdown parser and preview: domain → ui, browser tests
    search-replace/   search and replace
    analytics/        statistics
    language/         language menu and translations
    pwa/              installation and updates
  shared/             storage and files
  vendor/             CodeMirror bundle, highlight themes
  img/                icons
tools/codemirror/     builds src/vendor/codemirror.js
```

`domain` holds rules without browser APIs. Features do not import each other; `src/app/main.js` connects them. The page loads these modules directly, without a build step.

When a file is added, renamed, or changed, update the list in `sw.js` and raise `CACHE_NAME`: otherwise visitors keep the old version.

`docs/archive/` keeps old notes and test pages that the site does not use; it is not published.

## Technologies

HTML, CSS, JavaScript, Web Storage API, and Service Worker API. CodeMirror 6 is in the repository; Marked 9.1.6 and DOMPurify 3.0.5 come from jsDelivr, Highlight.js 11.9.0 from cdnjs.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
