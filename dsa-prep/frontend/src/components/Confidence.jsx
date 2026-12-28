import { rate } from '../domain/plan.js';
import { BUCKETS } from '../domain/revision.js';
import { itemOf, update, useProgress } from '../state/progress.js';

/** Rates how sure the user is about a problem. The rating decides when the problem comes back. */
export default function Confidence({ id, title }) {
  const progress = useProgress();
  const result = itemOf(progress, 'problems', id);
  return (
    <div className="seg" role="group" aria-label={`Confidence for ${title}, 1 to 5`}>
      {[1, 2, 3, 4, 5].map((c) => (
        <button
          key={c} disabled={!progress.ready} aria-label={`Confidence ${c}`} aria-pressed={result.confidence === c}
          title={`Comes back after ${BUCKETS[c <= 3 ? 'revisit' : 'confident'].days} days`}
          onClick={() => update('problems', id, rate(result, { confidence: c }))}
        >{c}</button>
      ))}
    </div>
  );
}
