import { useId } from 'react';
import { useDraft } from '../state/drafts.js';
import { CAUSES, mistakeOf } from '../domain/mistakes.js';
import { update, useProgress } from '../state/progress.js';
import { NotSaved } from './Notes.jsx';

/** One line for the mistake log: what went wrong with a problem. */
export default function MistakeNote({ id }) {
  const progress = useProgress();
  const field = useId();
  const mistake = mistakeOf(progress, id);
  const off = !progress.ready;
  const save = (change) => update('mistakes', id, { at: Date.now(), ...change });
  const { text, setText, flush, failed } = useDraft(`mistakes/${id}`, off, (line) => save({ text: line }));
  return (
    <div className="mistake">
      <label htmlFor={field}>What went wrong?</label>
      <select id={field} value={mistake.cause ?? ''} disabled={off} onChange={(e) => save({ cause: e.target.value || null })}>
        <option value="">Choose a reason</option>
        {Object.entries(CAUSES).map(([cause, name]) => <option key={cause} value={cause}>{name}</option>)}
      </select>
      <input
        type="text" maxLength={300} disabled={off} aria-label="In one line, what will you do differently?" placeholder="In one line, what will you do differently?"
        value={text ?? mistake.text} onChange={(e) => setText(e.target.value)} onBlur={flush}
      />
      {failed && <NotSaved retry={flush} />}
    </div>
  );
}
