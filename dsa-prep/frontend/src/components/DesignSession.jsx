import design from '../content/design.json';
import { itemOf, update, useProgress } from '../progress.js';
import Notes from './Notes.jsx';
import { Box, Fold, Rich } from './Text.jsx';

const STATES = [['not_started', 'Not started'], ['done', 'Done'], ['redo', 'Redo']];
const targetOf = (n) => (n <= 6 ? 5 : n <= 10 ? 7 : 8);

export default function DesignSession({ number }) {
  const progress = useProgress();
  const s = design.sessions[number - 1];
  const mine = itemOf(progress, 'design', number);
  const off = !progress.ready;
  const save = (patch) => update('design', number, patch);
  const tick = (i) => save({ checks: mine.checks.includes(i) ? mine.checks.filter((c) => c !== i) : [...mine.checks, i].sort() });
  return (
    <div className="txt">
      <div><h3>Session {number}: {s.design}</h3><p className="sm">{s.topic}</p></div>
      <Box title="Goal"><p>{s.goal}</p></Box>
      <Box title="Your two hours"><Rich>{s.schedule}</Rich></Box>
      {s.drills && <Box title="Estimation drills"><p>{s.drills}</p><Fold title="Answers"><p>{s.drillAnswers}</p></Fold></Box>}
      <Box title="Practice question"><p className="strong">{s.question}</p></Box>
      <div>
        <Fold title="The 45-minute framework"><Rich>{design.guide.framework}</Rich></Fold>
        <Fold title="How to explain a trade-off"><Rich>{design.guide.tradeoffs}</Rich></Fold>
      </div>
      <Box title="Trade-off to argue"><p>{s.tradeoff[0].toUpperCase() + s.tradeoff.slice(1)}</p></Box>
      <Box title="Check your answer">
        {s.checks.map((c, i) => (
          <label className="check" key={c}><input type="checkbox" disabled={off} checked={mine.checks.includes(i)} onChange={() => tick(i)} />{c}</label>
        ))}
      </Box>
      <Box title="Score yourself">
        <p>Aim for {targetOf(number)} or more out of 10 in this session. Choose Redo if you score lower.</p>
        <div className="ctl">
          <div className="seg wrap" role="group" aria-label="Score out of 10">
            {Array.from({ length: 11 }, (_, n) => (
              <button key={n} disabled={off} aria-pressed={mine.score === n} onClick={() => save({ score: mine.score === n ? null : n })}>{n}</button>
            ))}
          </div>
          <div className="seg" role="group" aria-label="Session status">
            {STATES.map(([status, label]) => (
              <button key={status} disabled={off} aria-pressed={mine.status === status} onClick={() => save({ status })}>{label}</button>
            ))}
          </div>
        </div>
        <Fold title="What earns points"><Rich>{design.guide.scoring}</Rich></Fold>
      </Box>
      <Notes key={number} id={`design/${number}`} label="What was your weakest area?" value={mine.note} disabled={off} save={(note) => save({ note })} />
    </div>
  );
}
