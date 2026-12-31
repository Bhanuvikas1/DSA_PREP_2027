import { useMemo } from 'react';
import { Answers } from '../components/Answer.jsx';
import Banner from '../components/Banner.jsx';
import Explain, { Locked } from '../components/Explain.jsx';
import Loading from '../components/Loading.jsx';
import ProblemResult from '../components/ProblemResult.jsx';
import ReportMistake from '../components/ReportMistake.jsx';
import ShareProblem from '../components/ShareProblem.jsx';
import { Box, Fold, Prose } from '../components/Text.jsx';
import { Solver } from '../components/Workspace.jsx';
import { DAYS, dayLink } from '../domain/plan.js';
import { practiceLink, practiceOf } from '../domain/practice.js';
import { PRACTICE_TESTS } from '../judge/practice.js';
import { showArguments, showValue } from '../judge/run.js';
import { testsOf } from '../judge/tests.js';
import { PRACTICE_TEXTS, useText } from '../state/lessons.js';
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

/** One of the new problems at the end of a lesson, with the editor beside it. */
export default function PracticePage({ problem }) {
  const { id, day, title, difficulty, minutes } = problem;
  const progress = useProgress();
  const { text: texts, ...loading } = useText(PRACTICE_TEXTS, day);
  const text = texts?.[id];
  const tests = useMemo(() => text && testsOf(text.tests, PRACTICE_TESTS[id]), [text, id]);
  const all = practiceOf(day);
  return (
    <>
      <Banner
        title={title} kicker={DAYS[day].title}
        side={<a className="btn" href={dayLink(progress, day, 'concept')}>Open the lesson</a>}
        tabs={all.map((p, i) => ({ href: practiceLink(p.id), label: `Problem ${i + 1}`, open: p.id === id }))} tabsLabel="New problems of this lesson"
      >
        <p><b className={`level ${difficulty}`}>{difficulty}</b> About {minutes} min</p>
      </Banner>
      <main className="band">
        <div className="in stack">
          {!text ? <Loading {...loading} /> : (
            <div className="solve">
              <div>
                <Question text={text} tests={tests} />
                <section className="card prob">
                  <div className="approach">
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
    </>
  );
}
