import { useState } from 'react';
import { isoOf, longDate, parseDate } from '../domain/plan.js';
import { savePlan, useProgress } from '../state/progress.js';
import { withStart } from '../domain/schedule.js';

/** Moves day 1. A new date must be today or later, but a start date that has passed since then stays as it is. */
export default function StartDate() {
  const progress = useProgress();
  const [draft, setDraft] = useState(null); // the date in the field, once the user has changed it
  const [undo, setUndo] = useState(null);
  const date = draft ?? progress.startDate;
  const today = isoOf(new Date());
  const changed = date !== progress.startDate;
  const isPast = changed && date !== '' && date < today;
  const save = () => {
    setUndo({ startDate: progress.startDate, order: progress.order });
    savePlan(withStart(progress, date));
    setDraft(null);
  };
  return (
    <form className="start" noValidate onSubmit={(e) => { e.preventDefault(); save(); }}>
      <label htmlFor="start">Start date</label>
      <input
        type="date" id="start" disabled={!progress.ready} min={today} value={date} aria-describedby="startnote"
        onChange={(e) => { setDraft(e.target.value); setUndo(null); }}
      />
      {changed && !isPast && date !== '' && <button className="btn go">Save</button>}
      <p id="startnote" role="status">
        {isPast && 'Choose today or a later date.'}
        {undo && !changed && (
          <>Day 1 is now {longDate(parseDate(progress.startDate))}. <button type="button" className="link" onClick={() => { savePlan(undo); setUndo(null); }}>Undo</button></>
        )}
      </p>
    </form>
  );
}
