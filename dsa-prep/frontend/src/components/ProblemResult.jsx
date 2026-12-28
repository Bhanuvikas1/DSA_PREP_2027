import { rate } from '../domain/plan.js';
import { BUCKETS, bucketOf, daysUntilDue } from '../domain/revision.js';
import { itemOf, removeProblem, update, useProgress } from '../state/progress.js';
import Confidence from './Confidence.jsx';
import MistakeNote from './MistakeNote.jsx';

const RESULTS = [['solved', 'Solved'], ['hint', 'With hint'], ['stuck', 'Stuck']];

const comesBack = (days) => (days < 1 ? 'due now' : days === 1 ? 'back tomorrow' : `back in ${days} days`);

/** Asks how a problem went. The answer decides when it comes back. */
export default function ProblemResult({ id, title }) {
  const progress = useProgress();
  const result = itemOf(progress, 'problems', id);
  const set = (change) => update('problems', id, rate(result, change));
  const off = !progress.ready;
  return (
    <>
      <div className="ctl" data-tour="rate">
        <b>How did it go?</b>
        <div className="seg" role="group" aria-label={`Result for ${title}`}>
          {RESULTS.map(([status, label]) => (
            <button key={status} disabled={off} aria-pressed={result.status === status} onClick={() => set({ status })}>{label}</button>
          ))}
        </div>
        <span>Confidence, 1 to 5</span>
        <Confidence id={id} title={title} />
        {(result.status || result.confidence) && <button className="link" disabled={off} onClick={() => removeProblem(id)}>Clear</button>}
        {result.status && bucketOf(result) && <p className="soft">In your {BUCKETS[bucketOf(result)].name} bucket, {comesBack(daysUntilDue(result))}.</p>}
      </div>
      {['hint', 'stuck'].includes(result.status) && <MistakeNote id={id} />}
    </>
  );
}
