import { SimpleEditor } from './simple-editor.js';

export { createEditorActions } from './editor-actions.js';

/** CodeMirror, or a plain text field when it cannot be loaded. */
export async function createEditor(container, options) {
  try {
    const { MarkdownEditor } = await import('./markdown-editor.js');
    return new MarkdownEditor(container, options);
  } catch (error) {
    console.warn('CodeMirror failed to load, the simple editor is used:', error);
    return new SimpleEditor(container, options);
  }
}
