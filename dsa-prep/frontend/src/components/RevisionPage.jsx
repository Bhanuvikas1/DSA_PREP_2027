import { dueProblems, patternStrength } from '../plan.js';
import { useProgress } from '../progress.js';
import Banner from './Banner.jsx';
import MistakeLog from './MistakeLog.jsx';
import { Paged } from './Pager.jsx';
import ProblemRow from './ProblemRow.jsx';

function Due() {
  const progress = useProgress();
  const due = dueProblems(progress);
  return (
      <div className="in two">
        <section>
          <h2>Due for revision</h2>
          <p className="lead">After you solve one, rate it again. Low ratings come back in 2 to 3 days and high ones after weeks.</p>
          <Paged items={due} size={3} label="Problems to redo">{(shown) => <div className="stack">{shown.map((id) => <ProblemRow key={id} id={id} />)}</div>}</Paged>
          {!due.length && <p className="card">{progress.ready ? 'Nothing is due. Problems appear here a few days after you rate them.' : 'Waiting for your saved progress.'}</p>}
        </section>
        <section className="card">
          <h2>Pattern strength</h2>
          <p className="lead">This is your average confidence, marked down when you needed a hint or got stuck. Anything under 60% counts as weak.</p>
          <Paged items={patternStrength(progress)} size={8} label="Patterns">{(shown) => shown.map((p) => {
            const weak = p.score !== null && p.score < 60;
            return (
              <div className={weak ? 'bar low' : 'bar'} key={p.key}>
                <b>{p.name}{weak && <em> (weak)</em>}</b>
                <span>{p.score === null ? 'Not started' : `${p.score}% from ${p.rated} ${p.rated === 1 ? 'problem' : 'problems'}`}</span>
                <div><i style={{ width: `${p.score ?? 0}%` }} /></div>
              </div>
            );
          })}</Paged>
        </section>
      </div>
  );
}

export default function RevisionPage({ tab }) {
  const isLog = tab === 'mistakes';
  return (
    <>
      <Banner
        title="Revision" tabsLabel="Revision"
        tabs={[{ href: '#/revision', label: 'Problems to redo', open: !isLog }, { href: '#/revision/mistakes', label: 'Mistake log', open: isLog }]}
      >
        <p>{isLog ? 'Most people repeat the same few mistakes. Knowing yours is the fastest way to more points.' : 'Solving a problem again a few days later is what makes it stick. Do these from a blank editor.'}</p>
      </Banner>
      <main className="band">{isLog ? <MistakeLog /> : <Due />}</main>
    </>
  );
}
