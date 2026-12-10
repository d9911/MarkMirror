# MarkMirror

<img src="src/img/logoMarkMirror.svg" alt="MarkMirror icon" width="96">

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![CodeMirror 6](https://img.shields.io/badge/CodeMirror-6-D30707)
![Marked 9.1.6](https://img.shields.io/badge/Marked-9.1.6-333333?logo=markdown&logoColor=white)
![DOMPurify 3.0.5](https://img.shields.io/badge/DOMPurify-3.0.5-1A73E8)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/MarkMirror/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/MarkMirror/actions/workflows/check.yml)

MarkMirror — браузерный Markdown-редактор с панелями редактирования и предпросмотра.

**Онлайн:** [mark-mirror.d9911.org](https://mark-mirror.d9911.org/)

![Интерфейс MarkMirror](docs/screenshot.png)

## Подтверждённые возможности

- Редактирует Markdown и обновляет текстовый и HTML-предпросмотры; встроенный парсер поддерживает заголовки, форматирование, ссылки, изображения, списки, таблицы, списки задач, fenced code blocks, цитаты и inline HTML.
- Динамически загружает редактор CodeMirror и использует простой редактор, если этот импорт не выполнен.
- Импортирует файлы `.md` и `.txt`, экспортирует текущее содержимое в Markdown или HTML и очищает редактор.
- Предоставляет настройки автодополнения, синхронной прокрутки, выбора парсера, встроенных стилей экспорта, подсветки Markdown и масштаба предпросмотра.
- Предоставляет поиск и замену, в том числе с регулярными выражениями, учётом регистра, целыми словами и подтверждением, а также панель аналитики.
- Хранит содержимое документа и настройки в браузерном `localStorage`.
- Содержит web manifest; `PWAManager` регистрирует `sw.js` и обрабатывает запрос установки, когда его предоставляет браузер. Service worker кэширует статические файлы того же origin. Это описание включённой реализации; поддержка браузером и доступность ресурсов определяют её работу.

## Локальная разработка и сборка

В репозитории нет package manifest, lockfile или локальной конфигурации сборки. Это статическое приложение на ES-модулях: при проверке загрузки модулей или работы service worker отдавайте репозиторий через локальный HTTP-сервер. Локальные команды установки или сборки не определены.

## Структура

- `index.html` определяет интерфейс, импортирует внешние браузерные библиотеки и загружает модуль приложения.
- `src/script/` инициализирует приложение и элементы выбора языка.
- `src/ui/` содержит компоненты редактора, предпросмотра, аналитики и поиска/замены; `src/utils/` содержит помощники парсинга, хранилища, файлов, аналитики, действий редактора и PWA.
- `manifest.json` определяет manifest приложения, `sw.js` содержит стратегию same-origin кэширования, а `src/tests/` — браузерные тесты Markdown-парсера.

## Технологии и runtime-зависимости

Приложение использует браузерные HTML, CSS, JavaScript-модули, `localStorage`, Web App Manifest и Service Worker API. Документ загружает модули CodeMirror 6 с esm.sh, Highlight.js 11.9.0 с cdnjs, а DOMPurify 3.0.5 и Marked 9.1.6 — с jsDelivr. Конфигурация Node.js-зависимостей не отслеживается.

## Автор

Уведомление о copyright в репозитории указывает Denis Gutsuliak (`d9911.org`), 2024–2025.

## Лицензия

Полные условия — в файле [LICENSE](LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](LICENSE)
