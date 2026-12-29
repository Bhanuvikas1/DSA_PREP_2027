import { useState } from 'react';
import { PATTERNS, PROBLEMS, dayLink, dayOfProblem } from '../domain/plan.js';
import { itemOf, useProgress } from '../state/progress.js';
import Explain, { Locked } from './Explain.jsx';
import Icon from './Icon.jsx';
import LazyWorkspace from './LazyWorkspace.jsx';
import ProblemResult from './ProblemResult.jsx';
import ReportMistake from './ReportMistake.jsx';
import ShareProblem from './ShareProblem.jsx';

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
      <summary>Write and test your code</summary>
      {opened && <LazyWorkspace id={id} />}
    </details>
  );
}

/** `hidePattern` keeps the pattern secret in a mock until a result is recorded. `hideLink` is for the page of the question itself. `isWide` puts the editor beside the problem. */
export default function ProblemRow({ id, hidePattern = false, hideLink = false, isWide = false }) {
  const progress = useProgress();
  const p = PROBLEMS[id];
  const result = itemOf(progress, 'problems', id);
  const hasEditorBeside = isWide && Boolean(p.url);
  const about = (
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
      <div className="approach" data-tour="solve">
        <Explain id={id} alwaysOpen={hasEditorBeside} />
        {p.url && !hasEditorBeside && <Editor id={id} />}
        {p.approach && <Locked id={id} title="Our approach"><p>{p.approach}</p></Locked>}
      </div>
      <ProblemResult id={id} title={p.title} />
      <ShareProblem id={id} />
      <ReportMistake target={`problem/${id}`} />
    </section>
  );
  return hasEditorBeside ? <div className="solve">{about}<LazyWorkspace id={id} /></div> : about;
}
