import design from '../content/design.json';
import { dateOf, dayLink, dayOfSession, shortDate } from '../plan.js';
import { itemOf, useProgress } from '../progress.js';
import Banner from './Banner.jsx';
import { Box, Rich } from './Text.jsx';

const LABEL = { not_started: 'Not started', done: 'Done', redo: 'Redo' };

export default function DesignPage() {
  const progress = useProgress();
  const { guide, sessions } = design;
  return (
    <>
      <Banner title="System design">
        <p>Fourteen 2-hour sessions, one a week, from fundamentals to timed mocks. The readings open on other websites. {guide.missed}</p>
      </Banner>
      <main className="band"><div className="in">
        {sessions.map((s) => {
          const day = dayOfSession(s.n);
          const mine = itemOf(progress, 'design', s.n);
          return (
            <a className="row" key={s.n} href={dayLink(progress, day)}>
              <b>{s.n}</b><span>{shortDate(dateOf(progress, day))}</span><b>{s.design}</b>
              <span>{s.topic}. {LABEL[mine.status]}{mine.score !== null && `, ${mine.score} out of 10`}</span>
            </a>
          );
        })}
        <div className="txt guide">
          <Box title="What interviewers expect"><Rich>{guide.expect}</Rich></Box>
          <Box title="The 45-minute framework"><Rich>{guide.framework}</Rich></Box>
          <Box title="Explaining a trade-off"><Rich>{guide.tradeoffs}</Rich></Box>
          <Box title="Scoring yourself"><Rich>{guide.scoring}</Rich></Box>
        </div>
      </div></main>
    </>
  );
}
