import { parseDate } from '../plan.js';
import { saveStart, useProgress } from '../progress.js';

export default function StartDate() {
  const { ready, startDate } = useProgress();
  return (
    <div className="start">
      <label htmlFor="start">Day 1 is on</label>
      <input type="date" id="start" disabled={!ready} value={startDate} onChange={(e) => e.target.value && saveStart(e.target.value)} />
      {parseDate(startDate).getDay() !== 1 && (
        <p className="strong">Day 1 is not a Monday, so system design days no longer fall on Saturdays. Moving by whole weeks keeps them there.</p>
      )}
    </div>
  );
}
