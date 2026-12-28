import { useState } from 'react';
import { isExplained } from '../domain/plan.js';
import { itemOf, update, useProgress } from '../state/progress.js';
import Notes from './Notes.jsx';
import { Fold } from './Text.jsx';

/** Asks the user to explain their solution. It stays open while a solved problem has no explanation, or from the start with `alwaysOpen`. */
export default function Explain({ id, alwaysOpen = false }) {
  const progress = useProgress();
  const explained = isExplained(progress, id);
  const [isOpen, setOpen] = useState(null); // null until the user opens or closes it
  const open = isOpen ?? (alwaysOpen || (!explained && Boolean(progress.problems[id]?.status)));
  return (
    <details open={open} onToggle={(e) => { if (e.currentTarget.open !== open) setOpen(e.currentTarget.open); }}>
      <summary>{explained ? 'Your explanation' : 'Explain your solution in your own words'}</summary>
      <div className="box" onFocus={() => setOpen(true)}>
        <p className="soft">
          Write it as you would say it to an interviewer. Which pattern is it, and what told you? What are the steps, and why do they give the right answer? What are the time and memory? Which edge cases did you check?
        </p>
        <Notes
          id={`words/${id}`} label="Your explanation" value={itemOf(progress, 'words', id).text} disabled={!progress.ready}
          save={(text) => update('words', id, { text })}
        />
      </div>
    </details>
  );
}

/** An approach or solution that opens once the user has explained their own, or asks to see it anyway. */
export function Locked({ id, title, children }) {
  const progress = useProgress();
  const [shown, setShown] = useState(false);
  if (shown || isExplained(progress, id)) return <Fold title={title}>{children}</Fold>;
  return (
    <p className="locked">
      <b>{title}</b> opens after you explain your own idea above, in a sentence or two.{' '}
      <button className="link" onClick={() => setShown(true)}>I&apos;m stuck, show it now</button>
    </p>
  );
}
