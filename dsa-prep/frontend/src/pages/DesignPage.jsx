import design from '../content/design.json';
import { dateOf, dayLink, dayOfSession, isExtra, shortDate } from '../domain/plan.js';
import { itemOf, useProgress } from '../state/progress.js';
import Banner from '../components/Banner.jsx';
import { Paged } from '../components/Pager.jsx';
import { Fold, Rich } from '../components/Text.jsx';

const LABEL = { not_started: 'Not started', done: 'Done', redo: 'Redo' };

export default function DesignPage() {
  const progress = useProgress();
  const { guide, sessions } = design;
  return (
    <>
      <Banner tone="lilac" art="servers" title="System design">
        <p>Fourteen sessions of two hours, from fundamentals to timed mocks. Each one starts with a simple explanation and has videos and articles to go with it. {guide.missed}</p>
      </Banner>
      <main className="band"><div className="in">
        <Paged items={sessions} size={7} label="Sessions" nameOf={(i) => (i ? 'Sessions 8 to 14' : 'Sessions 1 to 7')}>{(shown) => shown.map((s) => {
          const day = dayOfSession(s.n);
          const mine = itemOf(progress, 'design', s.n);
          return (
            <a className="row" key={s.n} href={dayLink(progress, day)}>
              <b>{s.n}</b><span>{isExtra(progress, day) ? 'Extra' : shortDate(dateOf(progress, day))}</span><b>{s.design}</b>
              <span>{s.topic}. {LABEL[mine.status]}{mine.score !== null && `, ${mine.score} out of 10`}</span>
            </a>
          );
        })}</Paged>
        <div className="card guide">
          <h2>Guides for every session</h2>
          <Fold title="What interviewers expect"><Rich>{guide.expect}</Rich></Fold>
          <Fold title="The 45-minute framework"><Rich>{guide.framework}</Rich></Fold>
          <Fold title="Explaining a trade-off"><Rich>{guide.tradeoffs}</Rich></Fold>
          <Fold title="Scoring yourself"><Rich>{guide.scoring}</Rich></Fold>
        </div>
      </div></main>
    </>
  );
}
