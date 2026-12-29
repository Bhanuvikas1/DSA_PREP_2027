import { useCallback, useEffect, useState } from 'react';
import { decide, deleteCommunityProblem, fetchCommunityProblem } from '../api/community.js';
import Banner from '../components/Banner.jsx';
import Explain, { Locked } from '../components/Explain.jsx';
import ProblemResult from '../components/ProblemResult.jsx';
import ReportMistake from '../components/ReportMistake.jsx';
import ShareProblem from '../components/ShareProblem.jsx';
import TestResults from '../components/TestResults.jsx';
import { Box, Code, Prose } from '../components/Text.jsx';
import { Solver } from '../components/Workspace.jsx';
import { STATUS, communityLink, contributedBy, problemIdOf } from '../domain/community.js';
import { PATTERNS } from '../domain/plan.js';
import { MIN_TESTS, communityTests } from '../judge/community.js';
import { LANGUAGES } from '../judge/languages.js';
import { runTests, showArguments, showValue } from '../judge/run.js';
import { useAccount } from '../state/account.js';
import { loadCommunity } from '../state/community.js';

function Text({ problem, tests }) {
  return (
    <div className="txt card">
      <Box title="The question"><Prose text={problem.statement} /></Box>
      {problem.limits && <Box title="Limits"><Prose text={problem.limits} /></Box>}
      {tests.tests.slice(0, MIN_TESTS).map(({ args, expected }, i) => (
        <Box key={i} title={`Example ${i + 1}`}><pre tabIndex={0}>{showArguments(tests.signature, args)}{'\n'}Output: {showValue(expected)}</pre></Box>
      ))}
      {problem.isAnyOrder && <p className="soft">The items of the answer can be in any order.</p>}
    </div>
  );
}

const Solution = ({ problem }) => (
  <>
    <Prose text={problem.approach} />
    <Code code={problem.solutionCode} language={problem.solutionLanguage} />
  </>
);

/** Asks once more before a problem is deleted for everyone. */
function Delete({ onDelete }) {
  const [sure, setSure] = useState(false);
  if (!sure) return <button className="link" onClick={() => setSure(true)}>Delete</button>;
  return <><button className="btn danger" onClick={onDelete}>Delete for ever</button><button className="btn" onClick={() => setSure(false)}>Keep it</button></>;
}

/** Runs the solution of the author against the tests, so that the owner does not have to trust them. */
function Check({ problem, tests }) {
  const [state, setState] = useState({}); // { busy }, { report } or { failure }
  const run = () => {
    setState({ busy: true });
    runTests(problem.solutionLanguage, tests, problem.solutionCode, tests.tests).then((report) => setState({ report }), (error) => setState({ failure: error.message }));
  };
  return (
    <>
      <div className="nav">
        <button className="btn" disabled={state.busy} onClick={run}>{state.busy ? 'Running…' : `Run the solution, ${tests.tests.length} tests`}</button>
        <span className="sm">In {LANGUAGES[problem.solutionLanguage].name}</span>
      </div>
      {state.failure && <p className="warn">{state.failure}</p>}
      {state.report && <TestResults signature={tests.signature} report={state.report} />}
    </>
  );
}

/** Where the owner of the site decides about a problem. */
function Decision({ problem, tests, onDecide, onDelete }) {
  const [note, setNote] = useState(problem.note);
  const isApproved = problem.status === 'APPROVED';
  return (
    <section className="card decision">
      <h3>{isApproved ? 'This problem is published' : 'Your decision'}</h3>
      {!isApproved && (
        <ol>
          <li>Read the question. Is it clear, and written in their own words?</li>
          <li>Run the solution of the author. All tests should pass.</li>
          <li>Approve it, or tell the author what to change.</li>
        </ol>
      )}
      <Check problem={problem} tests={tests} />
      <details><summary>Read the solution</summary><div className="box"><Solution problem={problem} /></div></details>
      <label>Message to the author
        <textarea value={note} maxLength={1000} onChange={(e) => setNote(e.target.value)} placeholder="What should they change? You need this only to send it back." />
      </label>
      <div className="nav">
        {!isApproved && <button className="btn go" onClick={() => onDecide('APPROVED', note)}>Approve and publish</button>}
        <button className="btn" disabled={!note.trim()} onClick={() => onDecide('RETURNED', note)}>{isApproved ? 'Take it down and send it back' : 'Send it back'}</button>
        <a className="btn" href={communityLink(problem.id, 'edit')}>Edit</a>
        <Delete onDelete={onDelete} />
      </div>
    </section>
  );
}

/** What the author sees until the problem is published. */
function Progress({ problem, onDelete }) {
  const isReturned = problem.status === 'RETURNED';
  return (
    <section className="card decision">
      <h3>{STATUS[problem.status]}</h3>
      {isReturned
        ? <><p>The owner of the site asks you to change something:</p><p className="written quote">{problem.note}</p></>
        : <p>Thank you! The owner of the site reads your problem and runs its tests. You find the answer here, under My problems.</p>}
      <div className="nav">
        <a className={isReturned ? 'btn go' : 'btn'} href={communityLink(problem.id, 'edit')}>{isReturned ? 'Change it and send it again' : 'Edit'}</a>
        <Delete onDelete={onDelete} />
      </div>
    </section>
  );
}

export default function CommunityProblemPage({ id }) {
  const { ownsSite } = useAccount();
  const [problem, setProblem] = useState(null);
  const [failure, setFailure] = useState(null);
  const refresh = useCallback(() => fetchCommunityProblem(id).then((next) => { setProblem(next); setFailure(null); }, (error) => setFailure(error.message)), [id]);
  useEffect(() => { refresh(); }, [refresh]);
  if (!problem) {
    return (
      <>
        <Banner tone="sun" art="people" title="Community problems" side={<a className="btn" href="#/community">All problems</a>} />
        <main className="band"><div className="in"><p className="card">{failure ?? 'Loading…'}</p></div></main>
      </>
    );
  }
  const problemId = problemIdOf(id);
  const { title, difficulty, pattern, status, updatedAt } = problem;
  const tests = communityTests(problem);
  const isApproved = status === 'APPROVED';
  const act = (action) => action.then(loadCommunity);
  const onDecide = (next, note) => act(decide(id, { status: next, note, updatedAt })).then(refresh, (error) => setFailure(error.message));
  const onDelete = () => act(deleteCommunityProblem(id)).then(() => { window.location.hash = '#/community'; }, (error) => setFailure(error.message));
  return (
    <>
      <Banner tone="sun" art="people" title={title} kicker={`Community problem, ${PATTERNS[pattern]}`} side={<a className="btn" href="#/community">All problems</a>}>
        <p><b className={`level ${difficulty}`}>{difficulty}</b> {contributedBy(problem)}</p>
      </Banner>
      <main className="band">
        <div className="in stack">
          {failure && <p className="warn" role="alert">{failure}</p>}
          {!isApproved && ownsSite && <Decision key={updatedAt} problem={problem} tests={tests} onDecide={onDecide} onDelete={onDelete} />}
          {!isApproved && !ownsSite && <Progress problem={problem} onDelete={onDelete} />}
          <div className="solve">
            <div>
              <Text problem={problem} tests={tests} />
              {isApproved && (
                <section className="card prob">
                  <div className="approach">
                    <Explain id={problemId} />
                    <Locked id={problemId} title="Solution"><Solution problem={problem} /></Locked>
                  </div>
                  <ProblemResult id={problemId} title={title} />
                  <ShareProblem id={problemId} />
                  <ReportMistake target={`problem/${problemId}`} />
                </section>
              )}
            </div>
            {isApproved
              ? <Solver id={problemId} title={title} problem={tests} />
              : <p className="card">The editor opens here for everyone once the problem is published.</p>}
          </div>
          {isApproved && ownsSite && <Decision key={updatedAt} problem={problem} tests={tests} onDecide={onDecide} onDelete={onDelete} />}
        </div>
      </main>
    </>
  );
}
