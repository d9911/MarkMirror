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

Un editor Markdown con dos lados: a la izquierda escribes, a la derecha se refleja la página terminada.

El caleidoscopio de arriba está hecho de tu texto: encabezados, listas, citas, código y enlaces añaden cristal de cinco colores distintos.

**Sitio:** [mark-mirror.d9911.org](https://mark-mirror.d9911.org/)

![Se escribe un texto y cada elemento nuevo añade su color al caleidoscopio](demo.gif)

## Funciones

- Muestra la página terminada mientras escribes. Cada elemento tiene el mismo color a ambos lados del espejo.
- Abre archivos `.md` y `.txt`, guarda Markdown o una página HTML lista con estilos.
- Busca y reemplaza: expresiones regulares con grupos, palabras completas, mayúsculas y un modo «una por una» con decisión en cada coincidencia.
- Cuenta líneas, palabras, encabezados, puntos de lista, citas, código, enlaces, imágenes y tareas.
- Muestra la página con el ancho de un móvil, desplaza ambos lados juntos y amplía la vista previa del 50 al 200%.
- Funciona en español, inglés y ruso, con tema oscuro y claro.
- Guarda el texto en el navegador y no lo envía a ninguna parte. Se instala como aplicación y se abre sin internet después de la primera visita.
- Tiene atajos de teclado para archivos, búsqueda, ayuda y estadísticas; F1 abre la lista.
- El caleidoscopio se queda quieto si el sistema pide reducir el movimiento.

## Capturas

| Tres idiomas, dos temas |
| --- |
| ![Tres idiomas, dos temas](screenshot.png) |

| Inglés, oscuro | Ruso, claro | Español, vista previa |
| --- | --- | --- |
| ![Móvil: Inglés, oscuro](phone-1.png) | ![Móvil: Ruso, claro](phone-2.png) | ![Móvil: Español, vista previa](phone-3.png) |

## Tecnologías

Sin framework y sin compilación: el navegador carga los mismos archivos que ves en el repositorio. Todas las bibliotecas y fuentes están junto al código, **0 peticiones a otros sitios**.

```mermaid
flowchart LR
  text["Tu texto"] --> parser["Analizador"]
  parser --> clean["DOMPurify"]
  clean --> page["Página terminada"]
  page --> file["Archivo .html"]
  text --> count["Recuento de elementos"]
  count --> glass{{"Cinco colores de cristal"}}
  glass --> kaleidoscope["Caleidoscopio"]
```

Un texto sigue dos caminos: a la página y al cristal.

### Colores del cristal

| Cristal | Markdown | Significado |
| --- | --- | --- |
| ![Glass Ruby](https://img.shields.io/badge/Glass-Ruby-ff4d6d) | `# ` | encabezados |
| ![Glass Amber](https://img.shields.io/badge/Glass-Amber-ffb52e) | `- ` `1. ` | listas |
| ![Glass Leaf](https://img.shields.io/badge/Glass-Leaf-23c48e) | `> ` | citas |
| ![Glass Sky](https://img.shields.io/badge/Glass-Sky-3d9bff) | `` ` `` ```` ``` ```` | código |
| ![Glass Violet](https://img.shields.io/badge/Glass-Violet-a96bff) | `[ ]( )` | enlaces e imágenes |

Cuantos más elementos de un tipo tiene el texto, más fragmentos de su color aparecen. La proporción crece con la raíz cuadrada del número, así que una sola cita se ve incluso junto a cien puntos de lista.

### De qué está hecho

| Tecnología | Qué hace aquí | Código |
| --- | --- | --- |
| ![WebGL GLSL](https://img.shields.io/badge/WebGL-GLSL-a96bff?logo=webgl&logoColor=white) | Dibuja el cristal: fragmentos de Voronoi con líneas de plomo entre ellos y un lado iluminado en cada uno. | [shader.js](../src/features/kaleidoscope/ui/shader.js) |
| ![Mirrors 12 sectors](https://img.shields.io/badge/Mirrors-12_sectors-ff4d6d) | Pliega la imagen en doce sectores reflejados alrededor de la palabra. Como máximo 24 fotogramas por segundo y parada total fuera de la pantalla. | [kaleidoscope.js](../src/features/kaleidoscope/ui/kaleidoscope.js) |
| ![Glass √ count](https://img.shields.io/badge/Glass-%E2%88%9A_count-ffb52e) | Cuenta los elementos del texto y los convierte en proporciones de los cinco colores. | [markdown-elements.js](../src/shared/markdown-elements.js) |
| ![CodeMirror 6](https://img.shields.io/badge/CodeMirror-6-d30707?logo=codemirror&logoColor=white) | El editor con números de línea, plegado y sugerencias. Si no se carga, lo sustituye un campo de texto simple. | [markdown-editor.js](../src/features/editor/markdown-editor.js) |
| ![Markdown own parser + Marked 9](https://img.shields.io/badge/Markdown-own_parser_%2B_Marked_9-3d9bff?logo=markdown&logoColor=white) | Convierte Markdown en HTML; en los ajustes se puede cambiar a Marked.js. | [markdown-parser.js](../src/features/preview/domain/markdown-parser.js) |
| ![DOMPurify 3.5.2](https://img.shields.io/badge/DOMPurify-3.5.2-23c48e) | Limpia la página terminada para que no se ejecute código oculto en un archivo ajeno. | [preview-panel.js](../src/features/preview/ui/preview-panel.js) |
| ![CSS mirrored corners](https://img.shields.io/badge/CSS-mirrored_corners-663399?logo=css&logoColor=white) | Los botones y paneles de la derecha reflejan las formas de la izquierda. | [base.css](../src/app/styles/base.css) |
| ![PWA offline](https://img.shields.io/badge/PWA-offline-5a0fc8?logo=pwa&logoColor=white) | Un service worker guarda los archivos del sitio y una prueba comprueba que su lista esté completa. | [sw.js](../sw.js) |
| ![i18n EN, RU, ES](https://img.shields.io/badge/i18n-EN%2C_RU%2C_ES-125cb8) | Un módulo pequeño y tres diccionarios; una prueba compara sus claves. | [index.js](../src/shared/i18n/index.js) |
| ![Fonts Unbounded, Onest, Martian Mono](https://img.shields.io/badge/Fonts-Unbounded%2C_Onest%2C_Martian_Mono-4285f4?logo=googlefonts&logoColor=white) | La palabra, la interfaz y el texto fuente tienen cada uno su fuente; las dos últimas incluyen latín y cirílico. | [fonts.css](../src/fonts/fonts.css) |
| ![GitHub Actions check](https://img.shields.io/badge/GitHub_Actions-check-2088ff?logo=githubactions&logoColor=white) | Comprueba la sintaxis, los enlaces a archivos y las pruebas en cada push. | [check.yml](../.github/workflows/check.yml) |
| ![Cloudflare static](https://img.shields.io/badge/Cloudflare-static-f38020?logo=cloudflare&logoColor=white) | Sirve los archivos tal como son; no hay código de servidor. | [wrangler.jsonc](../wrangler.jsonc) |

### Cuánto pesa el sitio

![JavaScript propio 181,4 KB → 52,0 KB gzip](https://img.shields.io/badge/JavaScript_propio-181%2C4_KB_%E2%86%92_52%2C0_KB_gzip-f7df1e?logo=javascript&logoColor=f7df1e)
![Bibliotecas 807,1 KB → 275,6 KB gzip](https://img.shields.io/badge/Bibliotecas-807%2C1_KB_%E2%86%92_275%2C6_KB_gzip-d30707)
![CSS 25,8 KB → 8,7 KB gzip](https://img.shields.io/badge/CSS-25%2C8_KB_%E2%86%92_8%2C7_KB_gzip-663399?logo=css&logoColor=white)
![Fuentes 156,2 KB](https://img.shields.io/badge/Fuentes-156%2C2_KB-4285f4?logo=googlefonts&logoColor=white)

Medido en los archivos del sitio el 23 de diciembre de 2026; cada archivo comprimido por separado con gzip.

## Ejecución local

La página está hecha de módulos ES, así que necesita un servidor HTTP; no se puede abrir el archivo directamente. Con Node.js 22 o posterior:

```bash
npm run dev     # Wrangler con las cabeceras de producción
npm run check   # sintaxis y enlaces a archivos locales
npm test        # pruebas
```

Sin Node.js, ejecuta `python3 -m http.server 8000` y abre [http://localhost:8000](http://localhost:8000).

## Estructura

```text
wrangler.jsonc        ajustes de publicación en Cloudflare
index.html            marcado y metadatos
sw.js                 caché; está en la raíz para servir todo el sitio
src/                  código de la aplicación
  app/                punto de entrada que conecta las funciones, estilos globales, ejemplo y ayuda
  features/
    kaleidoscope/     fondo: recuento de elementos → cristal
    editor/           CodeMirror, editor simple, botones bajo el texto
    preview/          analizador de Markdown y vista previa: domain → ui
    search-replace/   buscar y reemplazar
    analytics/        estadísticas de tu trabajo
    pwa/              instalación y actualizaciones
    language/         menú de idiomas
    theme/            temas oscuro y claro
    scrollbar/        barra de desplazamiento
    design-prompt/    descripción del diseño
  shared/             traducciones, archivos, almacenamiento, avisos
  vendor/             paquete de CodeMirror, Marked, DOMPurify, Highlight.js
  fonts/              Unbounded, Onest, Martian Mono (SIL OFL 1.1)
  img/                iconos
tools/codemirror/     compila src/vendor/codemirror.js
```

Si se añade o se quita un archivo, actualiza la lista en `sw.js` (una prueba lo recuerda). Después de cualquier cambio sube `CACHE_NAME`; si no, los visitantes conservan la versión antigua.

`docs/archive/` guarda archivos que el sitio ya no usa; no se publica.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2025–2026.

## Licencia

El código usa la GNU General Public License v3 con condiciones adicionales del autor al final del archivo: publicar copias y el uso comercial requieren permiso por escrito. El texto completo está en [LICENSE](../LICENSE).

Las fuentes y bibliotecas conservan sus propias licencias libres; cada una se abre desde su insignia.

[![License: GPL-3.0 with additional terms](https://img.shields.io/badge/License-GPL--3.0_%2B_terms-a42e2b?logo=gnu&logoColor=white)](../LICENSE)
[![Unbounded OFL-1.1](https://img.shields.io/badge/Unbounded-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/unbounded-LICENSE.txt)
[![Onest OFL-1.1](https://img.shields.io/badge/Onest-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/onest-LICENSE.txt)
[![Martian Mono OFL-1.1](https://img.shields.io/badge/Martian_Mono-OFL--1.1-4285f4?logo=googlefonts&logoColor=white)](../src/fonts/martian-mono-LICENSE.txt)
[![CodeMirror MIT](https://img.shields.io/badge/CodeMirror-MIT-3da639?logo=opensourceinitiative&logoColor=white)](https://github.com/codemirror/dev/blob/main/LICENSE)
[![Marked MIT](https://img.shields.io/badge/Marked-MIT-3da639?logo=opensourceinitiative&logoColor=white)](../src/vendor/libs/marked-LICENSE.md)
[![DOMPurify Apache-2.0 or MPL-2.0](https://img.shields.io/badge/DOMPurify-Apache--2.0_or_MPL--2.0-3da639?logo=opensourceinitiative&logoColor=white)](../src/vendor/libs/dompurify-LICENSE.txt)
[![Highlight.js BSD-3-Clause](https://img.shields.io/badge/Highlight.js-BSD--3--Clause-3da639?logo=opensourceinitiative&logoColor=white)](../src/vendor/highlight/LICENSE.txt)
