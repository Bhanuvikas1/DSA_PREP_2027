import { PATTERNS, PROBLEMS, dayLink, dayOfProblem, rate } from '../plan.js';
import { itemOf, removeProblem, update, useProgress } from '../progress.js';
import Explain, { Locked } from './Explain.jsx';

const RESULTS = [['solved', 'Solved'], ['hint', 'With hint'], ['stuck', 'Stuck']];

export function ProblemLink({ id }) {
  const progress = useProgress();
  const p = PROBLEMS[id];
  return p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.title}</a> : <a href={dayLink(progress, dayOfProblem(progress, id), 'question')}>{p.title}</a>;
}

/** `hidePattern` keeps the pattern secret in a mock until a result is recorded. */
export default function ProblemRow({ id, hidePattern = false }) {
  const progress = useProgress();
  const p = PROBLEMS[id];
  const result = itemOf(progress, 'problems', id);
  const set = (change) => update('problems', id, rate(result, change));
  const off = !progress.ready;
  return (
    <div className="prob">
      <div>
        <ProblemLink id={id} /><br />
        <small><b className={`level ${p.difficulty}`}>{p.difficulty}</b> About {p.minutes} min, {hidePattern && !result.status ? 'pattern hidden' : PATTERNS[p.pattern].toLowerCase()}</small>
      </div>
      <div className="ctl">
        <div className="seg" role="group" aria-label={`Result for ${p.title}`}>
          {RESULTS.map(([status, label]) => (
            <button key={status} disabled={off} aria-pressed={result.status === status} onClick={() => set({ status })}>{label}</button>
          ))}
        </div>
        <span className="sm">Confidence</span>
        <div className="seg" role="group" aria-label={`Confidence for ${p.title}, 1 to 5`}>
          {[1, 2, 3, 4, 5].map((c) => (
            <button key={c} disabled={off} aria-label={`Confidence ${c}`} aria-pressed={result.confidence === c} onClick={() => set({ confidence: c })}>{c}</button>
          ))}
        </div>
        {(result.status || result.confidence) && <button className="link" disabled={off} onClick={() => removeProblem(id)}>Clear</button>}
      </div>
      <div className="approach">
        <Explain id={id} />
        {p.approach && <Locked id={id} title="Approach"><p>{p.approach}</p></Locked>}
      </div>
    </div>
  );
}
