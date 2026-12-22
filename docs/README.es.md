# MarkMirror

<img src="../src/img/logoMarkMirror.svg" alt="MarkMirror" width="96">

[English](../README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![CodeMirror 6](https://img.shields.io/badge/CodeMirror-6-D30707)
![Marked 9.1.6](https://img.shields.io/badge/Marked-9.1.6-333333?logo=markdown&logoColor=white)
![DOMPurify 3.0.5](https://img.shields.io/badge/DOMPurify-3.0.5-1A73E8)
![App PWA](https://img.shields.io/badge/App-PWA-5A0FC8?logo=pwa&logoColor=white)
[![Check](https://github.com/d9911/MarkMirror/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/MarkMirror/actions/workflows/check.yml)

Un editor de Markdown con vista previa en vivo: el texto a la izquierda y la página terminada a la derecha.

**En línea:** [mark-mirror.d9911.org](https://mark-mirror.d9911.org/)

![Una lista y una cita aparecen en la vista previa mientras se escriben](demo.gif)

## Funciones

- Edita Markdown en CodeMirror y usa un editor simple si no se puede cargar.
- Abre archivos `.md` y `.txt` y guarda Markdown o HTML.
- Busca y reemplaza con expresiones regulares, palabras completas y confirmación de cada paso.
- Muestra estadísticas del texto y del trabajo con el documento.
- Ofrece autocompletado, desplazamiento sincronizado y zoom de la vista previa.
- Guarda el documento en el navegador. Se instala como aplicación; el service worker guarda en caché los archivos del sitio.

## Ejecución local

Es un sitio estático de módulos ES, así que necesita un servidor HTTP; no funciona al abrir el archivo directamente. Con Node.js 22 o posterior:

```bash
npm run dev     # Wrangler con las cabeceras de producción
npm run check   # sintaxis y referencias a archivos locales
```

Sin Node.js, ejecuta `python3 -m http.server 8000` y abre [http://localhost:8000](http://localhost:8000).

## Estructura

```text
wrangler.jsonc        ajustes de despliegue en Cloudflare
index.html            marcado y metadatos
sw.js                 caché; debe estar en la raíz para atender todo el sitio
src/                  código de la aplicación
  app/                punto de entrada que conecta las funciones y estilos globales
  features/
    editor/           CodeMirror, editor simple, barra de acciones
    preview/          análisis de Markdown y vista previa: domain → ui, pruebas en el navegador
    search-replace/   búsqueda y reemplazo
    analytics/        estadísticas
    language/         menú de idiomas y traducciones
    pwa/              instalación y actualizaciones
  shared/             almacenamiento y archivos
  vendor/             paquete de CodeMirror, temas de resaltado
  img/                iconos
tools/codemirror/     genera src/vendor/codemirror.js
```

`domain` contiene reglas sin API del navegador. Las funciones no se importan entre sí; `src/app/main.js` las conecta. La página carga los módulos directamente, sin compilación.

Al añadir, renombrar o cambiar un archivo, actualiza la lista de `sw.js` y sube `CACHE_NAME`; si no, los visitantes conservarán la versión anterior.

`docs/archive/` guarda notas y páginas de prueba antiguas que el sitio no usa; no se publican.

## Tecnologías

HTML, CSS, JavaScript, Web Storage API y Service Worker API. CodeMirror 6 está en el repositorio; Marked 9.1.6 y DOMPurify 3.0.5 se cargan desde jsDelivr y Highlight.js 11.9.0 desde cdnjs.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

Las condiciones completas están en [LICENSE](../LICENSE).

[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue)](../LICENSE)
