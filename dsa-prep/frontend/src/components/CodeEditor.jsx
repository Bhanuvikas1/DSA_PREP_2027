import { useEffect, useState } from 'react';
import { useDraft } from '../drafts.js';
import { LANGUAGES, starterOf } from '../judge/languages.js';
import { readArguments, runProgram, runTests, showArgument } from '../judge/run.js';
import { itemOf, update, useProgress } from '../progress.js';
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
  const look = () => fetch('/api/languages').then((r) => r.json()).then((list) => setFound(Object.fromEntries(list.map((l) => [l.id, l])))).catch(() => {});
  useEffect(() => { look(); }, []);
  return [found, look];
}

function useLanguage() {
  const [language, setLanguage] = useState(() => {
    const last = localStorage.getItem('language');
    return LANGUAGES[last] ? last : 'java';
  });
  return [language, (next) => { localStorage.setItem('language', next); setLanguage(next); }];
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
 * `onChecked(passed, total)` is called after a run of all tests, with the time at which the run began.
 */
export default function CodeEditor({ id, problem, onChecked }) {
  const progress = useProgress();
  const [languages, look] = useLanguages();
  const [language, setLanguage] = useLanguage();
  const [running, setRunning] = useState(false);
  const [outcome, setOutcome] = useState({}); // { report } or { failure }
  const [own, setOwn] = useState(null);
  const signature = problem?.signature ?? null;
  const key = `${id}.${language}`;
  const { text, setText, flush, failed } = useDraft(`code/${key}`, !progress.ready, (code) => update('code', key, { text: code }));
  const starter = starterOf(language, signature);
  const code = text ?? (itemOf(progress, 'code', key).text || starter);
  const about = languages?.[language];
  const isMissing = Boolean(about) && !about.version;

  useEffect(() => { setOutcome({}); }, [key]);

  const run = async (work, after) => {
    if (running || isMissing) return;
    const startedAt = Date.now();
    setRunning(true);
    setOutcome({});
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
  const runExamples = () => run(() => (signature ? runTests(language, signature, code, problem.tests.slice(0, EXAMPLES)) : runProgram(language, code)));
  const runAll = () => run(() => runTests(language, signature, code, problem.allTests()), ({ results }, startedAt) => {
    onChecked?.(results.filter((r) => r.verdict === 'passed').length, results.length, startedAt);
  });
  const runOwn = () => {
    const { args, problem: wrong } = readArguments(signature, own);
    if (wrong) setOutcome({ failure: wrong });
    else run(() => runTests(language, signature, code, [{ args }]));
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
            {Object.entries(LANGUAGES).map(([key2, l]) => (
              <option key={key2} value={key2}>{l.name}{languages && !languages[key2]?.version ? ' (not installed)' : ''}</option>
            ))}
          </select>
        </label>
        <button className="link" onClick={startOver} disabled={running}>Start over</button>
      </div>
      {problem?.note && <Prose text={problem.note} />}
      <CodeArea key={key} language={language} value={code} label="Your code" onChange={(next) => { if (next !== code) setText(next); }} onBlur={flush} onRun={runExamples} />
      {failed && <NotSaved retry={flush} />}
      {isMissing ? <Missing language={language} onCheck={look} /> : (
        <div className="nav runbar">
          <button className={signature ? 'btn' : 'btn go'} disabled={running} onClick={runExamples}>{signature ? 'Run examples' : 'Run'}</button>
          {signature && <button className="btn go" disabled={running} onClick={runAll}>Run all tests</button>}
          <span className="sm" role="status">{running ? 'Running…' : about?.note ?? 'Ctrl + Enter also runs it'}</span>
        </div>
      )}
      {outcome.failure && <p className="warn">{outcome.failure}</p>}
      {outcome.report && (signature ? <TestResults signature={signature} report={outcome.report} /> : <ProgramOutput report={outcome.report} />)}
      {signature && !isMissing && (
        <details onToggle={(e) => { if (e.currentTarget.open && own === null) setOwn(signature.params.map((p, i) => showArgument(p.type, problem.tests[0].args[i])).join('\n')); }}>
          <summary>Try your own input</summary>
          <div className="box">
            <label className="sm" htmlFor={`own-${id}`}>One line each for {signature.params.map((p) => p.name).join(', ')}</label>
            <textarea id={`own-${id}`} className="own" spellCheck={false} value={own ?? ''} onChange={(e) => setOwn(e.target.value)} />
            <div><button className="btn" disabled={running} onClick={runOwn}>Run this input</button></div>
          </div>
        </details>
      )}
    </div>
  );
}
