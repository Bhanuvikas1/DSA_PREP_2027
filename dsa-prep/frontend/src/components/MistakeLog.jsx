import { CAUSES, commonCauses, mistakesOf } from '../domain/mistakes.js';
import { shortDate } from '../domain/plan.js';
import { useProgress } from '../state/progress.js';
import { Paged } from './Pager.jsx';

const times = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);

/** The most common mistakes, and the latest lines about some topics. Shown before a contest. */
export function CommonMistakes({ topics }) {
  const progress = useProgress();
  const causes = commonCauses(progress).slice(0, 3);
  const lines = mistakesOf(progress).filter((m) => m.text.trim() && m.topics.some((t) => topics.includes(t))).slice(0, 4);
  return (
    <section className="txt">
      <h2>Watch out for these</h2>
      {!causes.length && !lines.length && <p>Your most common mistakes will show here. When a problem needs a hint or gets you stuck, write one line on why.</p>}
      {causes.length > 0 && <ul>{causes.map((c) => <li key={c.cause}>{c.name}, {times(c.count)}</li>)}</ul>}
      {lines.length > 0 && <><h4>Your own notes on {topics.length > 1 ? 'these topics' : 'this topic'}</h4><ul>{lines.map((m) => <li key={m.id}>{m.text}</li>)}</ul></>}
    </section>
  );
}

export default function MistakeLog() {
  const progress = useProgress();
  const list = mistakesOf(progress);
  const causes = commonCauses(progress);
  const most = causes[0]?.count ?? 1;
  if (!list.length) {
    return <div className="in"><section className="card"><h2>No mistakes yet</h2><p className="lead">When you record a problem as &quot;With hint&quot; or &quot;Stuck&quot;, a line opens under it that asks what went wrong. The same happens after a contest. Your answers are collected here.</p></section></div>;
  }
  return (
    <div className="in two">
      <section className="card">
        <h2>All mistakes</h2>
        <p className="lead">Read these before a contest or a mock interview.</p>
        <Paged items={list} size={8} label="Mistakes">{(shown) => shown.map((m) => (
          <div className="logline" key={m.id}>
            <p><a href={m.href}>{m.title}</a> <span className="sm">{shortDate(new Date(m.at))}</span></p>
            {m.text && <p>{m.text}</p>}
            {m.cause && <p className="sm">{CAUSES[m.cause]}</p>}
          </div>
        ))}</Paged>
      </section>
      <section className="card">
        <h2>Most common</h2>
        <p className="lead">Work on the first one this week.</p>
        {causes.map((c) => (
          <div className="bar" key={c.cause}><b>{c.name}</b><span>{times(c.count)}</span><div><i style={{ width: `${(c.count / most) * 100}%` }} /></div></div>
        ))}
      </section>
    </div>
  );
}
