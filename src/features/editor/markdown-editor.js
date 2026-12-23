// CodeMirror 6 Editor integration for MarkMirror Mobile

import { basicSetup } from 'codemirror';
import { EditorView, keymap } from '@codemirror/view';
import { Compartment, EditorState } from '@codemirror/state';
import { markdown } from '@codemirror/lang-markdown';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags } from '@lezer/highlight';
import { autocompletion, completionKeymap } from '@codemirror/autocomplete';

// The colours are the glass of the kaleidoscope: an element looks the same on both sides of the mirror.
// The order matters: a mark inside a heading, a quote, code or a link takes their colour.
const glass = HighlightStyle.define([
    { tag: tags.processingInstruction, color: 'var(--amber)' },
    { tag: tags.heading, color: 'var(--ruby)', fontWeight: '700' },
    { tag: tags.quote, color: 'var(--leaf)' },
    { tag: tags.monospace, color: 'var(--sky)' },
    { tag: [tags.link, tags.url], color: 'var(--violet)' },
    { tag: tags.strong, fontWeight: '700' },
    { tag: tags.emphasis, fontStyle: 'italic' },
    { tag: tags.strikethrough, textDecoration: 'line-through' },
    { tag: [tags.keyword, tags.tagName], color: 'var(--violet)' },
    { tag: [tags.string, tags.attributeValue], color: 'var(--leaf)' },
    { tag: [tags.number, tags.bool, tags.attributeName], color: 'var(--amber)' },
    { tag: tags.comment, color: 'var(--muted)' }
]);

export class MarkdownEditor {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            theme: 'light',
            autoComplete: true,
            onChange: null,
            onScroll: null,
            ...options
        };
        
        this.view = null;
        this.themeCompartment = new Compartment();
        this.completionCompartment = new Compartment();
        this.completions = this.createMarkdownCompletions();
        this.init();
    }

    // Initialize the editor
    init() {
        const extensions = [
            basicSetup,
            markdown(),
            EditorView.lineWrapping,
            syntaxHighlighting(glass),
            EditorView.contentAttributes.of({ 'aria-labelledby': 'editor-title' }),
            this.themeCompartment.of(this.getThemeExtension(this.options.theme)),
            keymap.of(completionKeymap),
            EditorView.updateListener.of((update) => {
                if (update.docChanged && this.options.onChange) {
                    this.options.onChange(this.getContent());
                }
            }),
            EditorView.domEventHandlers({
                scroll: (event, view) => {
                    if (this.options.onScroll) {
                        const scrollInfo = this.getScrollInfo();
                        this.options.onScroll(scrollInfo);
                    }
                }
            })
        ];

        extensions.push(this.completionCompartment.of(this.getCompletionExtension(this.options.autoComplete)));

        const state = EditorState.create({
            doc: this.options.initialContent || '',
            extensions
        });

        this.view = new EditorView({
            state,
            parent: this.container
        });
    }

    // Create Markdown completions
    createMarkdownCompletions() {
        return [
            // Headers
            { label: '# ', detail: 'Header 1', type: 'keyword' },
            { label: '## ', detail: 'Header 2', type: 'keyword' },
            { label: '### ', detail: 'Header 3', type: 'keyword' },
            { label: '#### ', detail: 'Header 4', type: 'keyword' },
            { label: '##### ', detail: 'Header 5', type: 'keyword' },
            { label: '###### ', detail: 'Header 6', type: 'keyword' },
            
            // Text formatting
            { label: '**bold**', detail: 'Bold text', type: 'keyword' },
            { label: '*italic*', detail: 'Italic text', type: 'keyword' },
            { label: '~~strikethrough~~', detail: 'Strikethrough text', type: 'keyword' },
            { label: '`code`', detail: 'Inline code', type: 'keyword' },
            
            // Lists
            { label: '- ', detail: 'Unordered list item', type: 'keyword' },
            { label: '1. ', detail: 'Ordered list item', type: 'keyword' },
            { label: '- [ ] ', detail: 'Task list item (unchecked)', type: 'keyword' },
            { label: '- [x] ', detail: 'Task list item (checked)', type: 'keyword' },
            
            // Links and images
            { label: '[text](url)', detail: 'Link', type: 'keyword' },
            { label: '![alt](url)', detail: 'Image', type: 'keyword' },
            
            // Code blocks
            { label: '```\ncode\n```', detail: 'Code block', type: 'keyword' },
            { label: '```javascript\ncode\n```', detail: 'JavaScript code block', type: 'keyword' },
            { label: '```python\ncode\n```', detail: 'Python code block', type: 'keyword' },
            { label: '```html\ncode\n```', detail: 'HTML code block', type: 'keyword' },
            { label: '```css\ncode\n```', detail: 'CSS code block', type: 'keyword' },
            
            // Other elements
            { label: '> ', detail: 'Blockquote', type: 'keyword' },
            { label: '---', detail: 'Horizontal rule', type: 'keyword' },
            { label: '| Column 1 | Column 2 |\n|----------|----------|\n| Cell 1   | Cell 2   |', detail: 'Table', type: 'keyword' },
            
            // HTML elements
            { label: '<details>\n<summary>Summary</summary>\nContent\n</details>', detail: 'Details/Summary', type: 'keyword' },
            { label: '<kbd>key</kbd>', detail: 'Keyboard key', type: 'keyword' },
            { label: '<mark>highlighted</mark>', detail: 'Highlighted text', type: 'keyword' }
        ];
    }

    // Markdown completion source
    markdownCompletionSource(context) {
        const word = context.matchBefore(/\w*/);
        if (word.from === word.to && !context.explicit) {
            return null;
        }

        return {
            from: word.from,
            options: this.completions.map(completion => ({
                label: completion.label,
                detail: completion.detail,
                type: completion.type,
                apply: completion.label
            }))
        };
    }

    // Get editor content
    getContent() {
        return this.view ? this.view.state.doc.toString() : '';
    }

    // Set editor content
    setContent(content) {
        if (this.view) {
            const transaction = this.view.state.update({
                changes: {
                    from: 0,
                    to: this.view.state.doc.length,
                    insert: content
                }
            });
            this.view.dispatch(transaction);
        }
    }

    // Get scroll information
    getScrollInfo() {
        if (!this.view) return { top: 0, height: 0, clientHeight: 0 };
        
        const dom = this.view.scrollDOM;
        return {
            top: dom.scrollTop,
            height: dom.scrollHeight,
            clientHeight: dom.clientHeight,
            percentage: dom.scrollHeight > 0 ? dom.scrollTop / (dom.scrollHeight - dom.clientHeight) : 0
        };
    }

    // Scroll to position
    scrollTo(position) {
        if (this.view) {
            const dom = this.view.scrollDOM;
            if (typeof position === 'number') {
                // Scroll by percentage
                const maxScroll = dom.scrollHeight - dom.clientHeight;
                dom.scrollTop = maxScroll * position;
            } else if (position.top !== undefined) {
                dom.scrollTop = position.top;
            }
        }
    }

    // Update theme
    updateTheme(theme) {
        this.options.theme = theme;
        if (this.view) {
            this.view.dispatch({
                effects: this.themeCompartment.reconfigure(this.getThemeExtension(theme))
            });
        }
    }

    getThemeExtension(theme) {
        return EditorView.darkTheme.of(theme === 'dark');
    }

    getCompletionExtension(enabled) {
        return autocompletion({ override: enabled ? [this.markdownCompletionSource.bind(this)] : [] });
    }

    // Toggle autocompletion
    toggleAutoComplete(enabled) {
        this.options.autoComplete = enabled;
        this.view.dispatch({ effects: this.completionCompartment.reconfigure(this.getCompletionExtension(enabled)) });
    }

    // Focus the editor
    focus() {
        if (this.view) {
            this.view.focus();
        }
    }

    // Get character count
    getCharacterCount() {
        return this.getContent().length;
    }

    // Get line count
    getLineCount() {
        return this.view ? this.view.state.doc.lines : 0;
    }

    // Get selected text
    getSelection() {
        if (!this.view) return '';

        const selection = this.view.state.selection.main;
        return this.view.state.doc.sliceString(selection.from, selection.to);
    }

    getSelectedText() {
        return this.getSelection();
    }

    replaceSelectedText(text) {
        this.view.dispatch(this.view.state.replaceSelection(text));
    }

    // Set selection
    setSelection(from, to) {
        if (!this.view) return;

        this.view.dispatch({
            selection: { anchor: from, head: to },
            scrollIntoView: true
        });
    }

    // Replace text in range
    replaceRange(from, to, text) {
        if (!this.view) return;

        this.view.dispatch({
            changes: { from, to, insert: text }
        });
    }

    // Get cursor position
    getCursor() {
        if (!this.view) return 0;
        return this.view.state.selection.main.head;
    }

    // Set cursor position
    setCursor(pos) {
        if (!this.view) return;

        this.view.dispatch({
            selection: { anchor: pos, head: pos },
            scrollIntoView: true
        });
    }

    // Destroy the editor
    destroy() {
        if (this.view) {
            this.view.destroy();
            this.view = null;
        }
    }
}
