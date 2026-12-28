import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import { useDraft } from '../state/drafts.js';
import { LANGUAGES, asComment, entryOf, starterOf } from '../judge/languages.js';
import { readArguments, runProgram, runTests, showArgument } from '../judge/run.js';
import { useLanguage } from '../state/language.js';
import { itemOf, submit, update, useProgress } from '../state/progress.js';
import CodeArea from './CodeArea.jsx';
import { NotSaved } from './Notes.jsx';
import TestResults, { ProgramOutput } from './TestResults.jsx';
import { Prose } from './Text.jsx';

const EXAMPLES = 3;
const INSTALL = {
  java: ['a JDK', 'winget install EclipseAdoptium.Temurin.21.JDK'],
  python: ['Python 3', 'winget install Python.Python.3.14'],
  csharp: ['the .NET SDK', 'winget install Microsoft.DotNet.SDK.10'],
  c: ['a C compiler', 'winget install BrechtSanders.WinLibs.POSIX.UCRT'],
  cpp: ['a C++ compiler', 'winget install BrechtSanders.WinLibs.POSIX.UCRT'],
};

function useLanguages() {
  const [found, setFound] = useState(null);
  const look = () => api.get('languages').then((list) => setFound(Object.fromEntries(list.map((l) => [l.id, l])))).catch(() => {});
  useEffect(() => { look(); }, []);
  return [found, look];
}

const Missing = ({ language, onCheck }) => {
  const [what, command] = INSTALL[language];
  return (
    <div className="missing">
      <p className="strong">{LANGUAGES[language].name} is not installed on your computer yet.</p>
      <p>To add {what} on Windows, run this in a terminal. Then close VS Code, open it again and start this site again.</p>
      <pre tabIndex={0}>{command}</pre>
      <button className="link" onClick={onCheck}>Check again</button>
    </div>
  );
};

/**
 * An editor that runs code on this computer. `id` names the problem for saving.
 * `problem` holds its signature and tests, see judge/problems.js. Without it, the user writes a whole program.
 * Submit runs all tests and keeps the program. `onChecked(passed, total)` is called after it, with the time at which the run began.
 */
export default function CodeEditor({ id, problem, onChecked }) {
  const progress = useProgress();
  const [languages, look] = useLanguages();
  const [language, setLanguage] = useLanguage();
  const [running, setRunning] = useState(false);
  const [outcome, setOutcome] = useState({}); // { report } or { failure }
  const [kept, setKept] = useState(null); // whether the last submission is stored
  const [own, setOwn] = useState(null);
  const signature = problem?.signature ?? null;
  const key = `${id}.${language}`;
  const { text, setText, flush, failed } = useDraft(`code/${key}`, !progress.ready, (code) => update('code', key, { text: code }));
  const starter = starterOf(language, signature);
  const code = text ?? (itemOf(progress, 'code', key).text || starter);
  const entry = signature && entryOf(language, signature);
  const isOldProgram = Boolean(signature) && signature.style !== 'function' && !code.includes(entry);
  const about = languages?.[language];
  const isMissing = Boolean(about) && !about.version;

  useEffect(() => { setOutcome({}); }, [key]);

  const run = async (work, after) => {
    if (running || isMissing) return;
    const startedAt = Date.now();
    setRunning(true);
    setOutcome({});
    setKept(null);
    flush();
    try {
      const report = await work();
      setOutcome({ report });
      after?.(report, startedAt);
    } catch (e) {
      setOutcome({ failure: e.message });
    } finally {
      setRunning(false);
    }
  };
  const runExamples = () => run(() => (signature ? runTests(language, problem, code, problem.tests.slice(0, EXAMPLES)) : runProgram(language, code)));
  const runAll = () => run(() => runTests(language, problem, code, problem.allTests()), ({ results, status }, startedAt) => {
    const passed = results.filter((r) => r.verdict === 'passed').length;
    if (status !== 'build') submit({ problemId: String(id).split('.')[0], language, code, passed, total: results.length }).then((stored) => setKept(Boolean(stored)));
    onChecked?.(passed, results.length, startedAt);
  });
  const runOwn = () => {
    const { args, problem: wrong } = readArguments(signature, own);
    if (wrong) setOutcome({ failure: wrong });
    else run(() => runTests(language, { signature }, code, [{ args }]));
  };
  const startOver = () => {
    if (code !== starter && !window.confirm('Delete your code for this problem and start over?')) return;
    setText(starter);
  };

  return (
    <div className="editor">
      <div className="editorbar">
        <label>Language{' '}
          <select value={language} disabled={running} onChange={(e) => setLanguage(e.target.value)}>
            {Object.entries(LANGUAGES).map(([name, l]) => (
              <option key={name} value={name}>{l.name}{languages && !languages[name]?.version ? ' (not installed)' : ''}</option>
            ))}
          </select>
        </label>
        <button className="link" onClick={startOver} disabled={running}>Start over</button>
      </div>
      {isOldProgram && (
        <div className="missing">
          <p>This code is from the time before this problem had tests. The tests call <code>{entry}</code>, which is not in it yet.</p>
          <button className="btn" onClick={() => setText(`${starter}\n${asComment(language, code)}`)}>Add it, and keep my code as a comment</button>
        </div>
      )}
      {problem?.note && <Prose text={problem.note} />}
      <CodeArea key={key} language={language} value={code} label="Your code" onChange={(next) => { if (next !== code) setText(next); }} onBlur={flush} onRun={runExamples} />
      {failed && <NotSaved retry={flush} />}
      {isMissing ? <Missing language={language} onCheck={look} /> : (
        <div className="nav runbar">
          <button className={signature ? 'btn' : 'btn go'} disabled={running} onClick={runExamples}>{signature ? 'Run examples' : 'Run'}</button>
          {signature && <button className="btn go" disabled={running} onClick={runAll}>Submit</button>}
          <span className="sm" role="status">{running ? 'Running…' : about?.note ?? (signature ? 'Submit runs all tests and saves your code' : 'Ctrl + Enter also runs it')}</span>
        </div>
      )}
      {kept === false && <p className="warn">Your code ran, but this submission could not be saved.</p>}
      {outcome.failure && <p className="warn">{outcome.failure}</p>}
      {outcome.report && (signature ? <TestResults signature={signature} report={outcome.report} /> : <ProgramOutput report={outcome.report} />)}
      {signature && !isMissing && (
        <details onToggle={(e) => { if (e.currentTarget.open && own === null) setOwn(signature.inputs.map((p, i) => showArgument(p.type, problem.tests[0].args[i])).join('\n')); }}>
          <summary>Try your own input</summary>
          <div className="box">
            <label className="sm" htmlFor={`own-${id}`}>One line each for {signature.inputs.map((p) => p.name).join(', ')}</label>
            <textarea id={`own-${id}`} className="own" spellCheck={false} value={own ?? ''} onChange={(e) => setOwn(e.target.value)} />
            <div><button className="btn" disabled={running} onClick={runOwn}>Run this input</button></div>
          </div>
        </details>
      )}
    </div>
  );
}
