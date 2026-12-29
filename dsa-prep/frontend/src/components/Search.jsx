import { useEffect, useMemo, useRef, useState } from 'react';
import { entriesOf, find } from '../domain/search.js';
import { useProgress } from '../state/progress.js';
import Icon from './Icon.jsx';

const isTyping = (element) => Boolean(element?.closest('input, textarea, select, [contenteditable=true]'));

function Panel({ sections, close }) {
  const progress = useProgress();
  const dialog = useRef(null);
  const [query, setQuery] = useState('');
  const [chosen, setChosen] = useState(0);
  const entries = useMemo(() => entriesOf(progress, sections), [progress, sections]);
  const results = find(entries, query);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && results.length) {
      event.preventDefault();
      setChosen((chosen + step + results.length) % results.length);
    }
  };
  const open = (event) => {
    event.preventDefault();
    if (!results[chosen]) return;
    window.location.hash = results[chosen].href;
    close();
  };
  return (
    <dialog ref={dialog} className="search" aria-label="Search" onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => { if (e.target === dialog.current) close(); }}>
      <form onSubmit={open} onKeyDown={onKeyDown}>
        <Icon name="search" />
        <input
          type="search" autoComplete="off" placeholder="Topic, problem or page" value={query} onChange={(e) => { setQuery(e.target.value); setChosen(0); }}
          role="combobox" aria-label="Search topics, problems and pages" aria-expanded={results.length > 0} aria-controls="found" aria-activedescendant={results.length ? `found-${chosen}` : undefined}
        />
        <button type="button" className="link" onClick={close}>Close</button>
      </form>
      <ul id="found" role="listbox" aria-label="Results">
        {results.map((r, i) => (
          <li key={`${r.kind} ${r.href} ${r.title}`} id={`found-${i}`} role="option" aria-selected={i === chosen} onPointerMove={() => setChosen(i)}>
            <a href={r.href} tabIndex={-1} onClick={close}><b>{r.title}</b><small>{r.kind}{r.about && `. ${r.about}`}</small></a>
          </li>
        ))}
      </ul>
      {!results.length && <p className="soft" role="status">{query.trim() ? 'Nothing matches that. Try a shorter word, or the number of a problem.' : 'Try "graph", "42" or "contests".'}</p>}
    </dialog>
  );
}

/** The search in the menu. The / key and Ctrl + K open it too. */
export default function Search({ sections }) {
  const [isOpen, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event) => {
      const isShortcut = event.key === '/' ? !isTyping(event.target) : event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey);
      if (!isShortcut || document.querySelector('dialog[open]')) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return (
    <>
      <button className="find" aria-label="Search" onClick={() => setOpen(true)}><Icon name="search" /><span>Search</span><kbd>/</kbd></button>
      {isOpen && <Panel sections={sections} close={() => setOpen(false)} />}
    </>
  );
}
