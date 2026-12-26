import 'vue-codemirror6/wc-auto';
import { carbonDark, carbonLight } from '@c60/codemirror-theme';
import { json } from '@codemirror/lang-json';
import { EditorView } from '@codemirror/view';

const getEditors = () => document.querySelectorAll('code-mirror');

/** Fixed height with scrolling inside the editor. */
const layout = EditorView.theme({
  '&': { height: '24rem' },
  '.cm-scroller': { overflow: 'auto' }
});

/** Enables JSON highlighting in every `<code-mirror>` of the page. */
export function setupEditors(): void {
  for (const editor of getEditors()) {
    editor.language = json();
  }
}

/** Switches every editor to the light or dark Carbon theme. */
export function setEditorTheme(dark: boolean): void {
  for (const editor of getEditors()) {
    editor.dark = dark;
    editor.extensions = [
      dark ? carbonDark : carbonLight,
      layout,
      // The editable element is inside the shadow root, so pass the label on to it.
      EditorView.contentAttributes.of({ 'aria-label': editor.getAttribute('aria-label') ?? '' })
    ];
  }
}
