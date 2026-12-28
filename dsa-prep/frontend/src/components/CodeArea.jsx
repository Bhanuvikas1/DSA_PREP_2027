import { indentWithTab } from '@codemirror/commands';
import { cpp } from '@codemirror/lang-cpp';
import { java } from '@codemirror/lang-java';
import { python } from '@codemirror/lang-python';
import { HighlightStyle, StreamLanguage, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { csharp } from '@codemirror/legacy-modes/mode/clike';
import { EditorView, keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import { tags } from '@lezer/highlight';
import { basicSetup } from 'codemirror';
import { useEffect, useRef } from 'react';

const MODES = { java, python, csharp: () => StreamLanguage.define(csharp), c: cpp, cpp };

const colours = syntaxHighlighting(HighlightStyle.define([
  { tag: [tags.keyword, tags.modifier, tags.operatorKeyword], color: 'var(--green)', fontWeight: 600 },
  { tag: [tags.string, tags.character], color: 'var(--red)' },
  { tag: [tags.number, tags.bool, tags.null], color: 'light-dark(#1d4fa8, #9cc3ff)' },
  { tag: [tags.typeName, tags.className], color: 'light-dark(#7a3d9a, #dcb0f5)' },
  { tag: tags.comment, color: 'var(--soft)', fontStyle: 'italic' },
]));

const look = EditorView.theme({
  '&': { fontSize: '14px', backgroundColor: 'var(--bg)', color: 'var(--ink)', height: '100%' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'var(--mono)', lineHeight: '1.55' },
  '.cm-content': { caretColor: 'var(--ink)' },
  '.cm-cursor': { borderLeftColor: 'var(--ink)' },
  '.cm-gutters': { backgroundColor: 'var(--pane)', color: 'var(--soft)', border: 'none' },
  '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'color-mix(in srgb, var(--pane) 60%, transparent)' },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground': { backgroundColor: 'light-dark(#cfe8dc, #2c5044) !important' },
  '.cm-tooltip, .cm-panels': { backgroundColor: 'var(--pane)', color: 'var(--ink)', border: '1px solid var(--line)' },
});

/** The text field for code. `onRun` is called for Ctrl + Enter. */
export default function CodeArea({ language, value, label, onChange, onBlur, onRun }) {
  const box = useRef(null);
  const view = useRef(null);
  const latest = useRef({});
  latest.current = { onChange, onBlur, onRun };

  useEffect(() => {
    view.current = new EditorView({
      parent: box.current, doc: value,
      extensions: [
        Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => { latest.current.onRun(); return true; } }])),
        basicSetup, keymap.of([indentWithTab]), indentUnit.of('    '), MODES[language](), colours, look,
        EditorView.contentAttributes.of({ 'aria-label': label }),
        EditorView.updateListener.of((u) => { if (u.docChanged) latest.current.onChange(u.state.doc.toString()); }),
        EditorView.domEventHandlers({ blur: () => { latest.current.onBlur(); } }),
      ],
    });
    return () => view.current.destroy();
  }, [language, label]);

  useEffect(() => {
    const { doc } = view.current.state;
    if (doc.toString() !== value) view.current.dispatch({ changes: { from: 0, to: doc.length, insert: value } });
  }, [value]);

  return <div className="codearea" ref={box} />;
}
