import { useId } from 'react';
import { useDraft } from '../state/drafts.js';

export const NotSaved = ({ retry }) => <p className="warn">This is not saved yet. <button className="link" onClick={retry}>Try again</button></p>;

/** `id` names the item the note belongs to. `save` returns a promise that is true once it is stored. */
export default function Notes({ id, label, value, disabled, save }) {
  const field = useId();
  const { text, setText, flush, failed } = useDraft(id, disabled, save);
  return (
    <div>
      <label htmlFor={field} className="strong">{label}</label>
      <textarea id={field} maxLength={10000} disabled={disabled} value={text ?? value ?? ''} onChange={(e) => setText(e.target.value)} onBlur={flush} />
      {failed && <NotSaved retry={flush} />}
    </div>
  );
}
