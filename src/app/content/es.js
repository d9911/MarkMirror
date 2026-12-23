export const sample = `# Dos lados de un texto

A la izquierda **Markdown**, a la derecha su *reflejo*. Cambia cualquier palabra y el espejo responde al instante.

## Listas

- Un punto con texto en **negrita**
- Un punto con *cursiva* y \`código\`
- Un punto con una palabra ~~tachada~~

1. Abre tu propio archivo \`.md\`
2. Descarga la página terminada

- [x] Leer el ejemplo
- [ ] Escribir algo propio

## Citas, enlaces, imágenes

> Cada elemento del texto añade su propio cristal de color al caleidoscopio de arriba.

[El proyecto en GitHub](https://github.com/d9911/MarkMirror)

![Logotipo de MarkMirror](src/img/icon-192x192.png)

## Colores del cristal

| Markdown | Cristal |
| --- | --- |
| \`# \` | rubí: encabezados |
| \`- \` | ámbar: listas |
| \`> \` | verde: citas |
| \`code\` | azul: código |
| \`[ ]( )\` | violeta: enlaces |

\`\`\`javascript
function reflect(text) {
  return [...text].reverse().join('');
}

reflect('MARK'); // KRAM
\`\`\`

<details>
<summary>Bloque desplegable</summary>
Su contenido queda oculto hasta que lo pulsas.
</details>

---

Borra este texto y empieza el tuyo. Se guarda en tu navegador.
`;

export const help = `## Markdown

\`\`\`
# Encabezado
**negrita**  *cursiva*  ~~tachado~~  \`código\`

- punto de lista
1. punto de lista
- [ ] tarea

> cita

[enlace](https://example.com)
![imagen](image.jpg)

| Columna 1 | Columna 2 |
| --- | --- |
| Celda | Celda |
\`\`\`

## Atajos de teclado

| Teclas | Acción |
| --- | --- |
| <kbd>Ctrl/⌘ + S</kbd> | Guardar en el navegador |
| <kbd>Ctrl/⌘ + O</kbd> | Abrir un archivo |
| <kbd>Ctrl/⌘ + E</kbd> | Descargar .md |
| <kbd>Ctrl/⌘ + Shift + E</kbd> | Descargar .html |
| <kbd>Ctrl + F</kbd> | Buscar |
| <kbd>Ctrl + H</kbd> | Buscar y reemplazar |
| <kbd>F1</kbd> | Ayuda |
| <kbd>F2</kbd> | Estadísticas |
| <kbd>Esc</kbd> | Cerrar la ventana |

## Estadísticas

MarkMirror cuenta el tiempo de trabajo, los caracteres escritos y el Markdown usado. Los datos se quedan solo en tu navegador y puedes borrarlos en la ventana de estadísticas.

## Aplicación

MarkMirror se puede instalar desde el menú del navegador. Después de la primera visita funciona también sin internet.
`;
