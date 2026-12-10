# MarkMirror

<img src="src/img/logoMarkMirror.svg" alt="MarkMirror icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![CodeMirror 6](https://img.shields.io/badge/CodeMirror-6-D30707)
![Marked 9.1.6](https://img.shields.io/badge/Marked-9.1.6-333333?logo=markdown&logoColor=white)
![DOMPurify 3.0.5](https://img.shields.io/badge/DOMPurify-3.0.5-1A73E8)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/MarkMirror/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/MarkMirror/actions/workflows/check.yml)

MarkMirror is a browser-based Markdown editor with editing and preview panels.

**Live:** [mark-mirror.d9911.org](https://mark-mirror.d9911.org/)

![MarkMirror interface](docs/screenshot.png)

## Verified capabilities

- Edit Markdown and update plain-text and HTML previews; the bundled parser supports headings, formatting, links, images, lists, tables, task lists, fenced code blocks, blockquotes, and inline HTML.
- Dynamically load a CodeMirror editor and fall back to a simple editor if that import fails.
- Import `.md` and `.txt` files, export the current content as Markdown or HTML, and clear the editor.
- Provide settings for autocomplete, synchronized scrolling, parser selection, embedded export styles, Markdown highlighting, and preview zoom.
- Provide search and replace controls, including regular-expression, case-sensitive, whole-word, and confirmation options, plus an analytics panel.
- Save document content and settings in browser `localStorage`.
- Include a web manifest; `PWAManager` registers `sw.js` and handles an install prompt when the browser provides one. The service worker caches same-origin static files. This describes the shipped implementation only; browser support and resource availability determine its behavior.

## Local development and build

The repository has no tracked package manifest, lockfile, or project-local build configuration. It is a static ES-module application: serve the repository through a local HTTP server when testing module loading or service-worker behavior. No project-local installation or build command is defined.

## Structure

- `index.html` defines the interface, imports external browser libraries, and loads the application module.
- `src/script/` initializes the application and language controls.
- `src/ui/` provides editor, preview, analytics, and search/replace components; `src/utils/` provides parsing, storage, file, analytics, editor-action, and PWA helpers.
- `manifest.json` defines the app manifest, `sw.js` contains the same-origin cache strategy, and `src/tests/` contains browser-oriented Markdown parser tests.

## Technologies and runtime dependencies

The app uses browser HTML, CSS, JavaScript modules, `localStorage`, Web App Manifest, and Service Worker APIs. Its document loads CodeMirror 6 modules from esm.sh, Highlight.js 11.9.0 from cdnjs, and DOMPurify 3.0.5 plus Marked 9.1.6 from jsDelivr. No Node.js dependency configuration is tracked.

## Author

The repository copyright notice identifies Denis Gutsuliak (`d9911.org`), 2024–2025.

## License

Read the complete terms in [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
