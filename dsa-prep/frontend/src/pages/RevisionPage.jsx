import Banner from '../components/Banner.jsx';
import MistakeLog from '../components/MistakeLog.jsx';
import { Paged } from '../components/Pager.jsx';
import ProblemRow from '../components/ProblemRow.jsx';
import RevisionRow from '../components/RevisionRow.jsx';
import { PROBLEMS, patternStrength } from '../domain/plan.js';
import { BUCKETS, revisionList } from '../domain/revision.js';
import { useProgress } from '../state/progress.js';

function PatternStrength() {
  const progress = useProgress();
  return (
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
  );
}

function Due({ list }) {
  const progress = useProgress();
  const due = list.filter((r) => r.daysLeft < 1);
  return (
    <div className="in two">
      <section>
        <h2>Due today</h2>
        <p className="lead">Solve each one again from an empty editor. Then rate your confidence, and it goes back into its bucket.</p>
        <Paged items={due} size={3} label="Problems to redo">
          {(shown) => <div className="stack">{shown.map((r) => (PROBLEMS[r.id] ? <ProblemRow key={r.id} id={r.id} /> : <div className="card" key={r.id}><RevisionRow {...r} /></div>))}</div>}
        </Paged>
        {!due.length && <p className="card">{progress.ready ? 'Nothing is due today.' : 'Waiting for your saved progress.'}</p>}
      </section>
      <PatternStrength />
    </div>
  );
}

function Bucket({ list, bucket }) {
  const { name, days, rating } = BUCKETS[bucket];
  return (
    <div className="in">
      <section className="card">
        <h2>{name}</h2>
        <p className="lead">Problems with confidence {rating}. Each one comes back {days} days after you last rated it. A new rating can move it to the other bucket.</p>
        <Paged items={list} size={10} label={`${name} problems`}>{(shown) => shown.map((r) => <RevisionRow key={r.id} {...r} />)}</Paged>
        {!list.length && <p>No problems here yet. Rate your confidence after you solve a problem.</p>}
      </section>
    </div>
  );
}

export default function RevisionPage({ tab }) {
  const list = revisionList(useProgress());
  const inBucket = (bucket) => list.filter((r) => r.bucket === bucket);
  const tabs = {
    '': [`Due today, ${list.filter((r) => r.daysLeft < 1).length}`, <Due key="due" list={list} />],
    revisit: [`Revisit, ${inBucket('revisit').length}`, <Bucket key="revisit" bucket="revisit" list={inBucket('revisit')} />],
    confident: [`Confident, ${inBucket('confident').length}`, <Bucket key="confident" bucket="confident" list={inBucket('confident')} />],
    mistakes: ['Mistake log', <MistakeLog key="mistakes" />],
  };
  const open = tabs[tab] ? tab : '';
  return (
    <>
      <Banner tone="mint" art="loop"
        title="Revision" tabsLabel="Revision"
        tabs={Object.entries(tabs).map(([path, [label]]) => ({ href: `#/revision${path && `/${path}`}`, label, open: path === open }))}
      >
        <p>{open === 'mistakes' ? 'Most people repeat the same few mistakes. Knowing yours is the fastest way to more points.' : 'You forget a problem unless you solve it again. Weak ones return every 3 days, strong ones every 10.'}</p>
      </Banner>
      <main className="band">{tabs[open][1]}</main>
    </>
  );
}
