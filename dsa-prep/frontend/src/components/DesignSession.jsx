import design from '../content/design.json';
import { itemOf, update, useProgress } from '../progress.js';
import Icon from './Icon.jsx';
import Notes from './Notes.jsx';
import Steps from './Steps.jsx';
import { Box, Fold, Rich } from './Text.jsx';

const STATES = [['not_started', 'Not started'], ['done', 'Done'], ['redo', 'Redo']];
const targetOf = (n) => (n <= 6 ? 5 : n <= 10 ? 7 : 8);

const Links = ({ title, icon, links }) => (
  <Box title={title}>
    <ul className="links">
      {links.map((l) => (
        <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer"><Icon name={icon} /><span><b>{l.title}</b><small>{l.by}</small></span></a></li>
      ))}
    </ul>
  </Box>
);

/** A session in four short pages. `linkOf` gives the address of a page, from 1. */
export default function DesignSession({ number, page, linkOf }) {
  const progress = useProgress();
  const s = design.sessions[number - 1];
  const mine = itemOf(progress, 'design', number);
  const off = !progress.ready;
  const save = (patch) => update('design', number, patch);
  const tick = (i) => save({ checks: mine.checks.includes(i) ? mine.checks.filter((c) => c !== i) : [...mine.checks, i].sort() });
  const pages = [
    ['In simple words', (
      <>
        <h3>{s.topic}</h3>
        <div className="picture"><p>{s.simple}</p></div>
        <aside className="words">
          <h4>Words you need</h4>
          <dl>{s.terms.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl>
        </aside>
        <Box title="Goal of this session"><p>{s.goal}</p></Box>
      </>
    )],
    ['Watch and read', (
      <>
        <Links title="Watch" icon="video" links={s.watch} />
        <Links title="Read" icon="article" links={s.read} />
        <p className="soft">These open on other websites. One video and one article are enough for a first time.</p>
        <Box title="Plan for your two hours"><Rich>{s.schedule}</Rich></Box>
      </>
    )],
    ['Practise', (
      <>
        <Box title="Your question"><p className="strong">{s.question}</p><p>Take a sheet of paper and 45 minutes. Talk out loud, as in an interview.</p></Box>
        {s.drills && <Box title="Estimation drills"><p>{s.drills}</p><Fold title="Answers"><p>{s.drillAnswers}</p></Fold></Box>}
        <Box title="A choice you should be able to defend"><p>{s.tradeoff[0].toUpperCase() + s.tradeoff.slice(1)}</p></Box>
        <div>
          <Fold title="How to use the 45 minutes"><Rich>{design.guide.framework}</Rich></Fold>
          <Fold title="How to explain a trade-off"><Rich>{design.guide.tradeoffs}</Rich></Fold>
        </div>
      </>
    )],
    ['Check yourself', (
      <>
        <Box title="Did your answer cover this?">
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
      </>
    )],
  ];
  const at = Math.min(pages.length, Math.max(1, page || 1)) - 1;
  return (
    <div className="concept">
      <Steps label="Pages of this session" at={at} pages={pages.map(([title], i) => ({ title, href: linkOf(i + 1) }))}>
        <article className="card reading txt" key={at}>{pages[at][1]}</article>
      </Steps>
    </div>
  );
}
