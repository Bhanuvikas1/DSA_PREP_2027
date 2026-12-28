import { useState } from 'react';
import { PATTERNS, PROBLEMS, dayLink, dayOfProblem, rate } from '../plan.js';
import { itemOf, removeProblem, update, useProgress } from '../progress.js';
import Explain, { Locked } from './Explain.jsx';
import Icon from './Icon.jsx';
import LazyWorkspace from './LazyWorkspace.jsx';
import MistakeNote from './MistakeNote.jsx';

const RESULTS = [['solved', 'Solved'], ['hint', 'With hint'], ['stuck', 'Stuck']];

export function ProblemLink({ id }) {
  const progress = useProgress();
  const p = PROBLEMS[id];
  return p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.title}</a> : <a href={dayLink(progress, dayOfProblem(progress, id), 'question')}>{p.title}</a>;
}

/** An editor for a problem from LeetCode. It loads when it is opened for the first time. */
function Editor({ id }) {
  const [opened, setOpened] = useState(false);
  return (
    <details onToggle={(e) => { if (e.currentTarget.open) setOpened(true); }}>
      <summary>Write code here</summary>
      {opened && <LazyWorkspace id={id} />}
    </details>
  );
}

/** `hidePattern` keeps the pattern secret in a mock until a result is recorded. `hideLink` is for the page of the question itself. */
export default function ProblemRow({ id, hidePattern = false, hideLink = false }) {
  const progress = useProgress();
  const p = PROBLEMS[id];
  const result = itemOf(progress, 'problems', id);
  const set = (change) => update('problems', id, rate(result, change));
  const off = !progress.ready;
  return (
    <section className="card prob">
      <header>
        <div>
          <h3>{p.title}</h3>
          <p><b className={`level ${p.difficulty}`}>{p.difficulty}</b> About {p.minutes} min, {hidePattern && !result.status ? 'pattern hidden' : PATTERNS[p.pattern].toLowerCase()}</p>
        </div>
        {p.url
          ? <a className="btn" href={p.url} target="_blank" rel="noreferrer">Read it on LeetCode<Icon name="link" /></a>
          : !hideLink && <a className="btn" href={dayLink(progress, dayOfProblem(progress, id), 'question')}>Open the question<Icon name="next" /></a>}
      </header>
      <div className="approach">
        <Explain id={id} />
        {p.url && <Editor id={id} />}
        {p.approach && <Locked id={id} title="Our approach"><p>{p.approach}</p></Locked>}
      </div>
      <div className="ctl">
        <b>How did it go?</b>
        <div className="seg" role="group" aria-label={`Result for ${p.title}`}>
          {RESULTS.map(([status, label]) => (
            <button key={status} disabled={off} aria-pressed={result.status === status} onClick={() => set({ status })}>{label}</button>
          ))}
        </div>
        <span>Confidence, 1 to 5</span>
        <div className="seg" role="group" aria-label={`Confidence for ${p.title}, 1 to 5`}>
          {[1, 2, 3, 4, 5].map((c) => (
            <button key={c} disabled={off} aria-label={`Confidence ${c}`} aria-pressed={result.confidence === c} onClick={() => set({ confidence: c })}>{c}</button>
          ))}
        </div>
        {(result.status || result.confidence) && <button className="link" disabled={off} onClick={() => removeProblem(id)}>Clear</button>}
      </div>
      {['hint', 'stuck'].includes(result.status) && <MistakeNote id={id} />}
    </section>
  );
}
