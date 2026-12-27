import { useEffect, useId, useState } from 'react';

const drafts = new Map(); // text MySQL does not have yet; kept here so leaving the page cannot lose it

/** `id` names the item the note belongs to. `save` returns a promise that is true once it is stored. */
export default function Notes({ id, label, value, disabled, save }) {
  const field = useId();
  const [, redraw] = useState(0);
  const [failed, setFailed] = useState(drafts.has(id));
  const draft = drafts.get(id);

  const flush = async () => {
    const text = drafts.get(id);
    if (text === undefined || disabled) return;
    const ok = await save(text);
    if (ok && drafts.get(id) === text) drafts.delete(id);
    setFailed(!ok);
  };

  useEffect(() => {
    if (draft === undefined) return undefined;
    const timer = setTimeout(flush, 900);
    return () => clearTimeout(timer);
  }, [draft]);

  useEffect(() => {
    const leave = () => { flush(); };
    window.addEventListener('pagehide', leave);
    return () => { window.removeEventListener('pagehide', leave); leave(); };
  }, [id, disabled]);

  return (
    <div>
      <label htmlFor={field} className="strong">{label}</label>
      <textarea
        id={field} maxLength={10000} disabled={disabled} value={draft ?? value ?? ''}
        onChange={(e) => { drafts.set(id, e.target.value); redraw((n) => n + 1); }} onBlur={flush}
      />
      {failed && draft !== undefined && (
        <p className="warn">This note is not saved yet. <button className="link" onClick={flush}>Try again</button></p>
      )}
    </div>
  );
}
