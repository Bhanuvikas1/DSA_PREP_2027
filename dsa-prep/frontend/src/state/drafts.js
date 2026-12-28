// Text that is saved while the user types.
import { useEffect, useState } from 'react';

const drafts = new Map(); // text MySQL does not have yet; kept here so leaving the page cannot lose it

/** `id` names the text. `save` returns a promise that is true once it is stored. `text` is undefined without a draft. */
export function useDraft(id, disabled, save) {
  const [, redraw] = useState(0);
  const [failed, setFailed] = useState(drafts.has(id));
  const text = drafts.get(id);

  const flush = async () => {
    const latest = drafts.get(id);
    if (latest === undefined || disabled) return;
    const ok = await save(latest);
    if (ok && drafts.get(id) === latest) drafts.delete(id);
    setFailed(!ok);
  };

  useEffect(() => {
    if (text === undefined) return undefined;
    const timer = setTimeout(flush, 900);
    return () => clearTimeout(timer);
  }, [text, id]);

  useEffect(() => {
    const leave = () => { flush(); };
    window.addEventListener('pagehide', leave);
    return () => { window.removeEventListener('pagehide', leave); leave(); };
  }, [id, disabled]);

  return { text, setText: (next) => { drafts.set(id, next); redraw((n) => n + 1); }, flush, failed: failed && text !== undefined };
}
