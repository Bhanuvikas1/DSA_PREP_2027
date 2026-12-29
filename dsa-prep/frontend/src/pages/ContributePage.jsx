import { useEffect, useState } from 'react';
import { changeCommunityProblem, contribute, fetchCommunityProblem } from '../api/community.js';
import { fetchProfile } from '../api/profile.js';
import Banner from '../components/Banner.jsx';
import CodeArea from '../components/CodeArea.jsx';
import Icon from '../components/Icon.jsx';
import TestResults from '../components/TestResults.jsx';
import TypedTests from '../components/TypedTests.jsx';
import { communityLink } from '../domain/community.js';
import { PATTERNS } from '../domain/plan.js';
import { MAX_PARAMS, TYPES, communityTests, draftOf, emptyForm, formOf, problemOfFunction, problemsOf, signatureOf, withParams } from '../judge/community.js';
import { LANGUAGES, starterOf } from '../judge/languages.js';
import { runTests } from '../judge/run.js';
import { isArray } from '../judge/signature.js';
import { useAccount } from '../state/account.js';
import { loadCommunity } from '../state/community.js';

const KEPT = 'new-problem'; // this tab keeps a new problem, so that a reload does not lose it
const SHOWN_PROBLEMS = 4;

const TypeOptions = () => Object.entries(TYPES).map(([type, [name]]) => <option key={type} value={type}>{name}, {type}</option>);

function FunctionFields({ form, set }) {
  const { params, returns, isAnyOrder } = form;
  const setParam = (at, change) => set(withParams(form, params.map((p, i) => (i === at ? { ...p, ...change } : p))));
  const remove = (at) => set(withParams(form, params.filter((_, i) => i !== at), params.map((_, i) => i).filter((i) => i !== at)));
  const add = () => set(withParams(form, [...params, { type: 'int', name: '' }], [...params.map((_, i) => i), -1]));
  const problem = form.name ? problemOfFunction(form) : null;
  return (
    <>
      <div className="pair">
        <label>Name of the function
          <input className="mono" value={form.name} maxLength={30} spellCheck={false} autoComplete="off" placeholder="countPairs" onChange={(e) => set({ name: e.target.value.trim() })} />
        </label>
        <label>It returns
          <select value={returns} onChange={(e) => set({ returns: e.target.value })}><TypeOptions /></select>
        </label>
      </div>
      {params.map((p, i) => (
        <div className="pair" key={i}>
          <label>Input {i + 1}
            <input className="mono" value={p.name} maxLength={30} spellCheck={false} autoComplete="off" placeholder="target" onChange={(e) => setParam(i, { name: e.target.value.trim() })} />
          </label>
          <label>Type of input {i + 1}
            <select value={p.type} onChange={(e) => setParam(i, { type: e.target.value })}><TypeOptions /></select>
          </label>
          {params.length > 1 && <button type="button" className="link" onClick={() => remove(i)}>Remove input {i + 1}</button>}
        </div>
      ))}
      {params.length < MAX_PARAMS && <div><button type="button" className="btn" onClick={add}><Icon name="plus" />Add an input</button></div>}
      {isArray(returns) && (
        <label className="switch"><input type="checkbox" checked={isAnyOrder} onChange={(e) => set({ isAnyOrder: e.target.checked })} />The items of the answer can be in any order</label>
      )}
      {problem && <p className="warn">{problem}</p>}
    </>
  );
}

/** The solution of the author. It has to pass every test before the problem can be sent. */
function SolutionFields({ form, set, signature, onRun, state }) {
  const { solutionLanguage: language, codes } = form;
  const code = codes[language] ?? (signature ? starterOf(language, signature) : '');
  const setCode = (text) => { if (text !== code) set({ codes: { ...codes, [language]: text } }); };
  return (
    <>
      <label>How does your solution work?
        <textarea value={form.approach} maxLength={3000} onChange={(e) => set({ approach: e.target.value })} placeholder="Explain the idea and why it is right. Add its time and memory." />
      </label>
      {signature ? (
        <div className="editor">
          <div className="editorbar">
            <label>Language{' '}
              <select value={language} disabled={state.busy} onChange={(e) => set({ solutionLanguage: e.target.value })}>
                {Object.entries(LANGUAGES).map(([key, { name }]) => <option key={key} value={key}>{name}</option>)}
              </select>
            </label>
            <button type="button" className="link" disabled={state.busy} onClick={() => set({ codes: { ...codes, [language]: undefined } })}>Start over</button>
          </div>
          <CodeArea key={language} language={language} value={code} label="Your solution" onChange={setCode} onBlur={() => {}} onRun={onRun} />
          <div className="nav runbar">
            <button type="button" className="btn" disabled={state.busy} onClick={onRun}>{state.busy ? 'Running…' : 'Run my solution against my tests'}</button>
          </div>
          {state.failure && <p className="warn" role="alert">{state.failure}</p>}
          {state.report && <TestResults signature={signature} report={state.report} />}
        </div>
      ) : <p className="soft">Describe the function above first. The editor then opens here.</p>}
    </>
  );
}

/** What is still missing, and the button that sends the problem. */
function Send({ missing, isChecked, isEdit, busy, failure, onSend }) {
  const [isOwn, setOwn] = useState(isEdit);
  const isReady = !missing.length && isChecked && isOwn;
  return (
    <section className="card">
      <h2>{isEdit ? 'Save it' : 'Send it'}</h2>
      <label className="switch"><input type="checkbox" checked={isOwn} onChange={(e) => setOwn(e.target.checked)} />I wrote this myself. It is not copied from LeetCode or another site.</label>
      {missing.length > 0 && (
        <div role="status">
          <p className="strong">Still missing</p>
          <ul>{missing.slice(0, SHOWN_PROBLEMS).map((text) => <li key={text}>{text}</li>)}{missing.length > SHOWN_PROBLEMS && <li>And {missing.length - SHOWN_PROBLEMS} more</li>}</ul>
        </div>
      )}
      {!missing.length && !isChecked && <p role="status">Now run your solution. Every test has to pass before you can send it.</p>}
      {failure && <p className="warn" role="alert">{failure}</p>}
      <div className="nav">
        <button type="button" className="btn go" disabled={!isReady || busy} onClick={onSend}>{busy ? 'One moment…' : isEdit ? 'Save the changes' : 'Send it for approval'}</button>
      </div>
      <p className="soft">The owner of the site checks every problem before others can see it. If you delete your account later, a published problem stays here without your name.</p>
    </section>
  );
}

function Form({ id, start }) {
  const { ownsSite } = useAccount();
  const [form, setForm] = useState(start);
  const [run, setRun] = useState({}); // { busy }, { report } or { failure }
  const [checked, setChecked] = useState(null); // the draft whose tests have all passed
  const [sending, setSending] = useState({});
  const set = (change) => setForm((old) => ({ ...old, ...change }));
  const signature = signatureOf(form);
  const missing = problemsOf(form);
  if (!form.contributor.trim()) missing.push('Enter the name that others will see.');
  const draft = draftOf(form);
  // Only these decide whether the tests pass, so a new title does not ask for another run.
  const tested = JSON.stringify([draft.signature, draft.isAnyOrder, draft.tests, draft.solutionLanguage, draft.solutionCode]);

  useEffect(() => { if (!id) sessionStorage.setItem(KEPT, JSON.stringify(form)); }, [id, form]);

  const check = async () => {
    const { tests, ...problem } = communityTests(draft);
    if (run.busy) return;
    if (tests.length < form.tests.length) {
      setRun({ failure: 'Correct your tests first. Each one needs its inputs and the right answer.' });
      return;
    }
    setRun({ busy: true });
    try {
      const code = draft.solutionCode || starterOf(form.solutionLanguage, signature);
      const report = await runTests(form.solutionLanguage, problem, code, tests);
      setRun({ report });
      if (report.results.every((r) => r.verdict === 'passed')) setChecked(tested);
    } catch (error) {
      setRun({ failure: error.message });
    }
  };
  const send = async () => {
    setSending({ busy: true });
    try {
      const number = id ?? (await contribute(draft)).id;
      if (id) await changeCommunityProblem(id, draft);
      else sessionStorage.removeItem(KEPT);
      loadCommunity();
      window.location.hash = communityLink(number);
    } catch (error) {
      setSending({ failure: error.message });
    }
  };

  return (
    <form className="contribute" onSubmit={(e) => e.preventDefault()}>
      <section className="card">
        <h2>1. The question</h2>
        <label>Title
          <input value={form.title} maxLength={80} placeholder="Pairs of matching socks" onChange={(e) => set({ title: e.target.value })} />
        </label>
        <div className="pair">
          <div>
            <p className="strong" id="difficulty">Difficulty</p>
            <div className="seg" role="group" aria-labelledby="difficulty">
              {['Easy', 'Medium', 'Hard'].map((level) => <button type="button" key={level} aria-pressed={form.difficulty === level} onClick={() => set({ difficulty: level })}>{level}</button>)}
            </div>
          </div>
          <label>Topic
            <select value={form.pattern} onChange={(e) => set({ pattern: e.target.value })}>
              {Object.entries(PATTERNS).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
            </select>
          </label>
        </div>
        <label>What should the program do?
          <textarea className="tall" value={form.statement} maxLength={5000} onChange={(e) => set({ statement: e.target.value })} placeholder="Tell a short story, and say exactly what goes in and what comes out." />
          <small>Write names from the code between backticks, such as `nums`. Start a line with a hyphen to make a list.</small>
        </label>
        <label>Limits, if there are any
          <textarea className="short" value={form.limits} maxLength={1000} onChange={(e) => set({ limits: e.target.value })} placeholder="- nums has 1 to 1000 numbers" />
        </label>
        <label>Your name
          <input value={form.contributor} maxLength={40} onChange={(e) => set({ contributor: e.target.value })} />
          <small>Others see it as Contributed by {form.contributor.trim() || 'your name'}.</small>
        </label>
      </section>
      <section className="card">
        <h2>2. The function</h2>
        <p className="lead">Everyone solves the problem by writing this function, in the language they like.</p>
        <FunctionFields form={form} set={set} />
      </section>
      <section className="card">
        <h2>3. The test cases</h2>
        <p className="lead">Write at least three. Good tests also try the unusual cases, such as an empty list, one item, or equal items. A text needs quotes: &quot;hello&quot;.</p>
        <TypedTests form={form} signature={signature} onChange={(tests) => set({ tests })} />
      </section>
      <section className="card">
        <h2>4. Your solution</h2>
        <p className="lead">It proves that your tests are right. Others can read it after they have tried the problem.</p>
        <SolutionFields form={form} set={set} signature={signature} onRun={check} state={run} />
      </section>
      <Send missing={missing} isChecked={checked === tested || Boolean(id && ownsSite && !missing.length)} isEdit={Boolean(id)} busy={sending.busy} failure={sending.failure} onSend={send} />
    </form>
  );
}

function kept() {
  try {
    return JSON.parse(sessionStorage.getItem(KEPT));
  } catch {
    return null;
  }
}

/** Adds a problem, or changes the one with this `id`. */
export default function ContributePage({ id }) {
  const [start, setStart] = useState(id ? null : kept);
  const [failure, setFailure] = useState(null);
  useEffect(() => {
    if (start) return;
    if (id) fetchCommunityProblem(id).then((problem) => setStart(formOf(problem)), (error) => setFailure(error.message));
    else fetchProfile().then((profile) => setStart(emptyForm(profile?.name.slice(0, 40))), () => setStart(emptyForm()));
  }, [id, start]);
  return (
    <>
      <Banner tone="sun" art="bricks" title={id ? 'Edit the problem' : 'Add a problem'} kicker="Community problems" side={<a className="btn" href={id ? communityLink(id) : '#/community'}>{id ? 'Back to the problem' : 'All problems'}</a>}>
        {!id && <p>Four short steps. What you write is kept in this tab until you send it.</p>}
      </Banner>
      <main className="band"><div className="in">
        {failure && <p className="card">{failure}</p>}
        {start && <Form id={id} start={start} />}
      </div></main>
    </>
  );
}
