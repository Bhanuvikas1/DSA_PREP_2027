import { useMemo } from 'react';
import { Answers } from '../components/Answer.jsx';
import Banner from '../components/Banner.jsx';
import Explain, { Locked } from '../components/Explain.jsx';
import { InterviewLock, RandomButton } from '../components/Interview.jsx';
import Loading from '../components/Loading.jsx';
import ProblemResult from '../components/ProblemResult.jsx';
import ReportMistake from '../components/ReportMistake.jsx';
import ShareProblem from '../components/ShareProblem.jsx';
import { Box, Fold, Prose } from '../components/Text.jsx';
import { Solver } from '../components/Workspace.jsx';
import { isInterviewOpen, isSolved } from '../domain/interview.js';
import { DAYS, PATTERNS, dayLink } from '../domain/plan.js';
import { practiceLink, practiceOf } from '../domain/practice.js';
import { PRACTICE_TESTS } from '../judge/practice.js';
import { showArguments, showValue } from '../judge/run.js';
import { testsOf } from '../judge/tests.js';
import { useAccount } from '../state/account.js';
import { textsFor, useText } from '../state/lessons.js';
import { useProgress } from '../state/progress.js';

const EXAMPLES = 2; // the first tests are the examples of the question

function Question({ text, tests }) {
  return (
    <div className="txt card">
      <Box title="The question"><Prose text={text.question} /></Box>
      <Box title="Limits"><Prose text={text.limits} /></Box>
      {tests.tests.slice(0, EXAMPLES).map(({ args, expected }, i) => (
        <Box key={i} title={`Example ${i + 1}`}>
          <pre tabIndex={0}>{showArguments(tests.signature, args)}{'\n'}Output: {showValue(expected)}</pre>
          {i === 0 && <Prose text={text.note} />}
        </Box>
      ))}
    </div>
  );
}

const Level = ({ problem: { difficulty, minutes } }) => <p><b className={`level ${difficulty}`}>{difficulty}</b> About {minutes} min</p>;

function LessonBanner({ problem }) {
  const { id, day, title } = problem;
  const progress = useProgress();
  return (
    <Banner
      title={title} kicker={DAYS[day].title}
      side={<a className="btn" href={dayLink(progress, day, 'concept')}>Open the lesson</a>}
      tabs={practiceOf(day).map((p, i) => ({ href: practiceLink(p.id), label: `Problem ${i + 1}`, open: p.id === id }))} tabsLabel="New problems of this lesson"
    >
      <Level problem={problem} />
    </Banner>
  );
}

const InterviewBanner = ({ problem, isOpen }) => (
  <Banner
    title={problem.title} kicker="Interview practice"
    side={<div className="nav"><a className="btn" href="#/interview">All questions</a>{isOpen && <RandomButton openId={problem.id} />}</div>}
  >
    <Level problem={problem} />
  </Banner>
);

/** A problem that was written for a lesson or for interview practice, with the editor beside it. */
export default function PracticePage({ problem }) {
  const { ownsSite } = useAccount();
  const progress = useProgress();
  if (!problem.isInterview) return <><LessonBanner problem={problem} /><Work problem={problem} /></>;
  const isOpen = isInterviewOpen(progress, ownsSite) || isSolved(progress, problem.id);
  return (
    <>
      <InterviewBanner problem={problem} isOpen={isOpen} />
      {isOpen ? <Work problem={problem} /> : <main className="band"><div className="in">{progress.ready ? <InterviewLock /> : <Loading />}</div></main>}
    </>
  );
}

function Work({ problem }) {
  const { id, title, file, isInterview, topics } = problem;
  const { text: texts, ...loading } = useText(textsFor(problem), file);
  const text = texts?.[id];
  const tests = useMemo(() => text && testsOf(text.tests, PRACTICE_TESTS[id]), [text, id]);
  return (
    <main className="band">
      <div className="in stack">
        {!text ? <Loading {...loading} /> : (
          <div className="solve">
            <div>
              <Question text={text} tests={tests} />
              <section className="card prob">
                <div className="approach">
                  {isInterview && <Fold title="Which patterns?"><p>{topics.map((t) => <span key={t} className="tag">{PATTERNS[t]}</span>)}</p></Fold>}
                  {text.hints.map((hint, i) => <Fold key={hint} title={`Hint ${i + 1}`}><Prose text={hint} /></Fold>)}
                  <Explain id={id} />
                  <Locked id={id} title="Our solution"><Prose text={text.solution} /><Answers answers={text.answers} /></Locked>
                </div>
                <ProblemResult id={id} title={title} />
                <ShareProblem id={id} />
                <ReportMistake target={`problem/${id}`} />
              </section>
            </div>
            <Solver id={id} title={title} problem={tests} />
          </div>
        )}
      </div>
    </main>
  );
}
