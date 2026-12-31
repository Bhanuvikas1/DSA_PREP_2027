import { useEffect, useState } from 'react';
import { fetchSubmissions } from '../api/progress.js';
import Answer, { Answers } from '../components/Answer.jsx';
import Banner from '../components/Banner.jsx';
import Confidence from '../components/Confidence.jsx';
import Explain, { Locked } from '../components/Explain.jsx';
import Icon from '../components/Icon.jsx';
import Loading from '../components/Loading.jsx';
import { Paged } from '../components/Pager.jsx';
import { Code, Prose } from '../components/Text.jsx';
import { PATTERNS, PROBLEMS, dayMonth, isExplained, lessons } from '../domain/plan.js';
import { PRACTICE } from '../domain/practice.js';
import { aboutProblem, isKnownProblem } from '../domain/problems.js';
import { draftsOf, solvedLink, solvedProblems } from '../domain/solved.js';
import { LANGUAGES } from '../judge/languages.js';
import { textsFor, useText } from '../state/lessons.js';
import { itemOf, useProgress } from '../state/progress.js';

const dateAndTime = (ms) => `${dayMonth(new Date(ms))}, ${new Date(ms).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;

/** The submissions of a problem, or undefined until they are loaded. */
function useSubmissions(id, count) {
  const [state, setState] = useState({});
  useEffect(() => {
    let isCurrent = true;
    fetchSubmissions(id).then((list) => isCurrent && setState({ list }), (error) => isCurrent && setState({ failure: error.message }));
    return () => { isCurrent = false; };
  }, [id, count]);
  return state;
}

/** Every submitted program, or the text of the editors when none was submitted yet. */
function MyCode({ id }) {
  const progress = useProgress();
  const { list, failure } = useSubmissions(id, itemOf(progress, 'submissions', id).total);
  const [chosen, setChosen] = useState(0);
  if (failure) return <p className="warn">{failure}</p>;
  if (!list) return <p>Loading your code…</p>;
  const programs = list.length
    ? list.map((s) => ({ key: s.id, language: s.language, code: s.code, label: s.passed === s.total ? 'Accepted' : `${s.passed} of ${s.total} tests`, isGood: s.passed === s.total, when: dateAndTime(s.submittedAt) }))
    : draftsOf(progress, id).map((d) => ({ key: d.language, ...d, label: 'From your editor', when: '' }));
  if (!programs.length) return <p>No code saved here. Write it in the editor of the problem and press <b>Submit</b>.</p>;
  const open = programs[Math.min(chosen, programs.length - 1)];
  return (
    <>
      <div className="programs" role="group" aria-label="Your programs">
        {programs.map((p, i) => (
          <button key={p.key} aria-pressed={p === open} onClick={() => setChosen(i)}>
            <b className={p.isGood ? 'good' : undefined}>{p.label}</b><span>{LANGUAGES[p.language].name}{p.when && `, ${p.when}`}</span>
          </button>
        ))}
      </div>
      <Code code={open.code} language={open.language} />
    </>
  );
}

function PracticeSolution({ id }) {
  const { text, ...loading } = useText(textsFor(PRACTICE[id]), PRACTICE[id].file);
  if (!text) return <Loading {...loading} />;
  return <Locked id={id} title="Our solution"><Prose text={text[id].solution} /><Answers answers={text[id].answers} /></Locked>;
}

function OurSolution({ id }) {
  if (PRACTICE[id]) return <PracticeSolution id={id} />;
  const { approach, topic } = PROBLEMS[id] ?? {};
  if (approach) return <Locked id={id} title="Our approach"><p>{approach}</p></Locked>;
  if (topic) return <Locked id={id} title="Our solution"><Prose text={lessons[topic].sol} /><Answer id={id} /></Locked>;
  return null; // a contest shows its solutions on its own page
}

function Details({ id }) {
  const progress = useProgress();
  const { title, topics, href } = aboutProblem(progress, id);
  const { url } = PROBLEMS[id] ?? {};
  return (
    <>
      <Banner
        title={title} kicker={topics.map((t) => PATTERNS[t]).join(', ')}
        side={(
          <div className="nav">
            <a className="btn" href="#/solved"><Icon name="back" />All solved problems</a>
            <a className="btn" href={href}>Solve it again</a>
            {url && <a className="btn" href={url} target="_blank" rel="noreferrer">LeetCode<Icon name="link" /></a>}
          </div>
        )}
      />
      <main className="band">
        <div className="in saved-problem">
          <section className="card">
            <h2>Your approach</h2>
            <Explain id={id} alwaysOpen />
            <OurSolution id={id} />
            <div className="ctl"><b>Confidence</b><Confidence id={id} title={title} /></div>
          </section>
          <section className="card"><h2>Your code</h2><MyCode id={id} /></section>
        </div>
      </main>
    </>
  );
}

function List() {
  const progress = useProgress();
  const [search, setSearch] = useState('');
  const [pattern, setPattern] = useState('');
  const all = solvedProblems(progress);
  const words = search.trim().toLowerCase();
  const found = all.filter((p) => p.title.toLowerCase().includes(words) && (!pattern || p.topics.includes(pattern)));
  const patterns = Object.entries(PATTERNS).filter(([key]) => all.some((p) => p.topics.includes(key)));
  return (
    <>
      <Banner title="Solved problems"><p>Every problem you solved, with the code you submitted and your own explanation.</p></Banner>
      <main className="band">
        <div className="in">
          {all.length > 0 && (
            <div className="filters">
              <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or number" aria-label="Search by name or number" />
              <select value={pattern} onChange={(e) => setPattern(e.target.value)} aria-label="Pattern">
                <option value="">All patterns</option>
                {patterns.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
              </select>
              <span role="status">{found.length} of {all.length}</span>
            </div>
          )}
          <Paged key={`${words} ${pattern}`} items={found} size={12} label="Solved problems">{(shown) => shown.map((p) => {
            const { total } = itemOf(progress, 'submissions', p.id);
            const { confidence } = itemOf(progress, 'problems', p.id);
            return (
              <a className="solvedrow" key={p.id} href={solvedLink(p.id)}>
                <b>{p.title}</b>
                <span><b className={`level ${p.difficulty}`}>{p.difficulty}</b> {p.topics.length === 1 ? PATTERNS[p.topics[0]] : 'Mixed topics'}</span>
                <span>{total ? `${total} ${total === 1 ? 'submission' : 'submissions'}` : 'No submission'}, {isExplained(progress, p.id) ? 'explained' : 'not explained yet'}</span>
                <span>{confidence ? `Confidence ${confidence} of 5` : 'Not rated yet'}</span>
              </a>
            );
          })}</Paged>
          {!found.length && <p className="card">{!progress.ready ? 'Waiting for your saved progress.' : all.length ? 'No solved problem matches this.' : 'Nothing here yet. Solve a problem and press Submit, and it appears here with your code.'}</p>}
        </div>
      </main>
    </>
  );
}

/** `id` opens one problem. Without it, the page lists all solved problems. */
export default function SolvedPage({ id }) {
  return id && isKnownProblem(id) ? <Details id={id} /> : <List />;
}
