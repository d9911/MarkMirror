# MarkMirror

<img src="../src/img/logoMarkMirror.svg" alt="MarkMirror" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![CodeMirror 6](https://img.shields.io/badge/CodeMirror-6-D30707)
![Marked 9.1.6](https://img.shields.io/badge/Marked-9.1.6-333333?logo=markdown&logoColor=white)
![DOMPurify 3.0.5](https://img.shields.io/badge/DOMPurify-3.0.5-1A73E8)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/MarkMirror/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/MarkMirror/actions/workflows/check.yml)

Редактор Markdown с живым просмотром: слева текст, справа готовая страница.

**Сайт:** [mark-mirror.d9911.org](https://mark-mirror.d9911.org/)

![Список и цитата появляются в просмотре по мере набора](demo.gif)

## Возможности

- Редактирует Markdown в CodeMirror, а если он не загрузился — в простом редакторе.
- Открывает файлы `.md` и `.txt`, сохраняет Markdown или HTML.
- Ищет и заменяет: регулярные выражения, целые слова, подтверждение каждого шага.
- Показывает статистику текста и работы с документом.
- Есть автодополнение, синхронная прокрутка и масштаб просмотра.
- Сохраняет документ в браузере. Устанавливается как приложение; service worker кеширует файлы сайта.

## Локальный запуск

Это статический сайт из ES-модулей, поэтому ему нужен HTTP-сервер: открыть файл напрямую не получится. С Node.js 22 или новее:

```bash
npm run dev     # Wrangler с боевыми заголовками
npm run check   # синтаксис и ссылки на локальные файлы
```

Без Node.js запустите `python3 -m http.server 8000` и откройте [http://localhost:8000](http://localhost:8000).

## Структура

```text
wrangler.jsonc        настройки публикации в Cloudflare
index.html            разметка и метаданные
sw.js                 кеш; лежит в корне, иначе не обслужит весь сайт
src/                  код приложения
  app/                точка входа, которая соединяет функции, и общие стили
  features/
    editor/           CodeMirror, простой редактор, панель действий
    preview/          разбор Markdown и просмотр: domain → ui, тесты в браузере
    search-replace/   поиск и замена
    analytics/        статистика
    language/         меню языков и переводы
    pwa/              установка и обновления
  shared/             хранилище и файлы
  vendor/             сборка CodeMirror, темы подсветки
  img/                иконки
tools/codemirror/     сборка src/vendor/codemirror.js
```

В `domain` лежат правила без API браузера. Функции не импортируют друг друга, их соединяет `src/app/main.js`. Страница загружает модули напрямую, без сборки.

Если файл добавлен, переименован или изменён, обновите список в `sw.js` и поднимите `CACHE_NAME`: иначе у посетителей останется старая версия.

В `docs/archive/` лежат старые заметки и тестовые страницы, которые сайт не использует; они не публикуются.

## Технологии

HTML, CSS, JavaScript, Web Storage API и Service Worker API. CodeMirror 6 лежит в репозитории; Marked 9.1.6 и DOMPurify 3.0.5 загружаются с jsDelivr, Highlight.js 11.9.0 — с cdnjs.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Лицензия

Полные условия — в файле [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
