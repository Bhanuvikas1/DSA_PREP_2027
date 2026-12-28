import { cut, showArguments, showValue } from '../judge/run.js';

const NAMES = { passed: 'Passed', wrong: 'Wrong answer', stopped: 'Stopped here', skipped: 'Not run', answer: 'Your answer' };

const Row = ({ name, text }) => <><dt>{name}</dt><dd><pre tabIndex={0}>{text}</pre></dd></>;

function Details({ signature, result }) {
  const { verdict, args, large, value, expected, printed } = result;
  return (
    <dl>
      <Row name="Input" text={large ? 'A large input that checks the speed. It is too long to show.' : showArguments(signature, args)} />
      {value !== undefined && <Row name={verdict === 'passed' ? 'Answer' : 'Your answer'} text={showValue(value)} />}
      {expected !== undefined && verdict !== 'passed' && <Row name="Right answer" text={expected.startsWith('#') ? 'Too long to show.' : showValue(expected)} />}
      {printed && <Row name="Printed" text={cut(printed)} />}
    </dl>
  );
}

const STOPPED = {
  timeout: (large) => (large ? 'Your program was too slow for the large input. Look for work that it repeats.' : 'Your program did not finish in time. Look for a loop that never ends.'),
  crashed: () => 'Your program crashed.',
  output: () => 'Your program printed too much and was stopped.',
  finished: () => 'Your program ended before it answered all tests. Check for a call that exits the program.',
};
const SILENT_CRASH = 'It gave no reason. That is usually an index outside an array, a missing null check, or recursion that goes too deep.';

function Trouble({ report, large }) {
  if (report.status === 'build') return <><p className="warn">Your code does not compile yet.</p><pre tabIndex={0}>{report.errors}</pre></>;
  return (
    <>
      <p className="warn">{STOPPED[report.status](large)}</p>
      {report.status === 'crashed' && (report.errors ? <pre tabIndex={0}>{report.errors}</pre> : <p>{SILENT_CRASH}</p>)}
      {report.printed && <><p>It printed this before it stopped:</p><pre tabIndex={0}>{cut(report.printed)}</pre></>}
    </>
  );
}

/** What happened to a program without tests. */
export function ProgramOutput({ report }) {
  const isFine = report.status === 'finished';
  return (
    <div className="results">
      {!isFine && <Trouble report={{ ...report, printed: '' }} />}
      {(isFine || report.printed) && <><p className="strong">Output</p><pre tabIndex={0}>{report.printed || 'Your program printed nothing.'}</pre></>}
      {isFine && report.errors && <pre tabIndex={0}>{report.errors}</pre>}
    </div>
  );
}

export default function TestResults({ signature, report }) {
  const { results } = report;
  const counted = results.filter((r) => r.expected !== undefined);
  const passed = counted.filter((r) => r.verdict === 'passed').length;
  const stopped = results.find((r) => r.verdict === 'stopped');
  const firstBad = results.findIndex((r) => ['wrong', 'stopped', 'answer'].includes(r.verdict));
  return (
    <div className="results">
      {counted.length > 0 && report.status !== 'build' && (
        <p className={passed === counted.length ? 'allpassed' : 'strong'}>
          {passed === counted.length ? `All ${passed} tests passed` : `${passed} of ${counted.length} tests passed`}
        </p>
      )}
      {(report.status === 'build' || stopped) && <Trouble report={report} large={stopped?.large} />}
      {report.status !== 'build' && results.map((r, i) => (
        <details key={i} open={i === firstBad} className={r.verdict}>
          <summary>{r.expected === undefined ? 'Your own test' : r.large ? 'Speed test' : `Test ${i + 1}`}: {NAMES[r.verdict]}{r.millis !== undefined && <span> {r.millis} ms</span>}</summary>
          <Details signature={signature} result={r} />
        </details>
      ))}
    </div>
  );
}
