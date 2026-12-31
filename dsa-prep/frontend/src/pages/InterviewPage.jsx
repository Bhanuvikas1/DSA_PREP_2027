import { useState } from 'react';
import Banner from '../components/Banner.jsx';
import { InterviewLock, RandomButton } from '../components/Interview.jsx';
import { Paged } from '../components/Pager.jsx';
import { QUESTIONS, STATES, findQuestions, isInterviewOpen, isSolved } from '../domain/interview.js';
import { PATTERNS } from '../domain/plan.js';
import { practiceLink } from '../domain/practice.js';
import { useAccount } from '../state/account.js';
import { itemOf, useProgress } from '../state/progress.js';

const LEVELS = ['Easy', 'Medium', 'Hard'];

function Questions({ filter, setFilter, found }) {
  const progress = useProgress();
  const [showsTags, setShowsTags] = useState(false);
  const change = (name) => (e) => setFilter({ ...filter, [name]: e.target.value });
  return (
    <>
      <div className="filters">
        <input type="search" value={filter.search} onChange={change('search')} placeholder="Search by name" aria-label="Search by name" />
        <select value={filter.difficulty} onChange={change('difficulty')} aria-label="Difficulty">
          <option value="">All levels</option>
          {LEVELS.map((level) => <option key={level}>{level}</option>)}
        </select>
        <select value={filter.topic} onChange={change('topic')} aria-label="Pattern">
          <option value="">All patterns</option>
          {Object.entries(PATTERNS).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select>
        <select value={filter.state} onChange={change('state')} aria-label="Solved or not">
          {Object.entries(STATES).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select>
        <label className="check"><input type="checkbox" checked={showsTags} onChange={(e) => setShowsTags(e.target.checked)} />Show patterns</label>
        <span role="status">{found.length} of {QUESTIONS.length}</span>
      </div>
      <Paged key={JSON.stringify(filter)} items={found} size={20} label="Questions">{(shown) => shown.map((q) => {
        const { confidence } = itemOf(progress, 'problems', q.id);
        return (
          <a className="solvedrow question" key={q.id} href={practiceLink(q.id)}>
            <b>{q.title}</b>
            <span><b className={`level ${q.difficulty}`}>{q.difficulty}</b> {q.minutes} min</span>
            <span>{isSolved(progress, q.id) ? `Solved${confidence ? `, confidence ${confidence} of 5` : ''}` : 'Not solved'}</span>
            {showsTags && <span className="tags">{q.topics.map((t) => <span key={t} className="tag">{PATTERNS[t]}</span>)}</span>}
          </a>
        );
      })}</Paged>
      {!found.length && <p className="card">No question matches this. Try another filter.</p>}
    </>
  );
}

export default function InterviewPage() {
  const progress = useProgress();
  const { ownsSite } = useAccount();
  const [filter, setFilter] = useState({ search: '', difficulty: '', topic: '', state: 'all' });
  const isOpen = isInterviewOpen(progress, ownsSite);
  const found = findQuestions(progress, filter);
  const solved = QUESTIONS.filter((q) => isSolved(progress, q.id)).length;
  return (
    <>
      <Banner title="Interview practice" side={isOpen && <RandomButton questions={found} />}>
        <p>Mixed questions, written for this site. In an interview, nobody tells you the pattern. So press Random question, find the pattern yourself, and solve it. {progress.ready && <b>You solved {solved} of {QUESTIONS.length}.</b>}</p>
      </Banner>
      <main className="band"><div className="in">
        {!progress.ready ? <p className="card">Waiting for your saved progress.</p> : isOpen ? <Questions filter={filter} setFilter={setFilter} found={found} /> : <InterviewLock />}
      </div></main>
    </>
  );
}
