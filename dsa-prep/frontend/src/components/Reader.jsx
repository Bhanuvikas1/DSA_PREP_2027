import { useEffect, useRef, useState } from 'react';
import { DAYS, dayLink, lessons } from '../plan.js';
import { itemOf, tickTask, useProgress } from '../progress.js';
import { Fold, JavaCode, Prose } from './Text.jsx';

const SIZES = [['small', 'Small'], ['medium', 'Medium'], ['large', 'Large']];
const PAPERS = [['auto', 'Auto'], ['light', 'Light'], ['sepia', 'Sepia'], ['dark', 'Dark']];

/** A display choice, remembered in this browser. */
function useChoice(key, options, fallback) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return options.some(([name]) => name === stored) ? stored : fallback;
  });
  const choose = (name) => {
    localStorage.setItem(key, name);
    setValue(name);
  };
  return [value, choose];
}

const Choice = ({ label, options, value, choose }) => (
  <div className="seg" role="group" aria-label={label}>
    {options.map(([name, text]) => <button key={name} aria-pressed={value === name} onClick={() => choose(name)}>{text}</button>)}
  </div>
);

function sectionsOf(day) {
  const d = DAYS[day], x = lessons[day];
  return [
    ['In short', <Prose text={d.why} />, 'lede'],
    ['How to spot it', <Prose text={d.spot} />, 'callout'],
    x.refresh && ['Java refresh: type this out once', <JavaCode code={x.refresh} />],
    ['The full idea', <Prose text={x.idea} />],
    ['Worked example', <Prose text={x.walk} />],
    ['From brute force to this idea', <Prose text={x.steps} />],
    ['Why it is correct', <Prose text={x.why} />],
    ['Code to know by heart', <JavaCode code={x.code} />],
    ['Time and memory', <Prose text={x.cost} />],
    ['Java tips', <Prose text={d.java} />],
    ['Variations you may meet', <Prose text={x.vary} />],
    ['When to use something else', <Prose text={x.when} />],
    ['Common mistakes', <Prose text={x.bugs} />],
    ['How to say it in an interview', <Prose text={x.say} />, 'callout'],
    ['Can you answer this?', <><Prose text={d.check} /><Fold title="Show the answer"><Prose text={x.ans} /></Fold></>, 'callout'],
  ].filter(Boolean);
}

export default function Reader({ day }) {
  const progress = useProgress();
  const article = useRef(null);
  const [size, setSize] = useChoice('reader-size', SIZES, 'medium');
  const [paper, setPaper] = useChoice('reader-paper', PAPERS, 'auto');
  const [place, setPlace] = useState({ section: 0, read: 0 });
  const sections = sectionsOf(day);
  const isRead = itemOf(progress, 'tasks', day).done.includes('concept');

  useEffect(() => {
    const look = () => {
      const box = article.current.getBoundingClientRect();
      const read = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
      const tops = [...article.current.querySelectorAll('section')].map((s) => s.getBoundingClientRect().top);
      const passed = tops.filter((top) => top < window.innerHeight / 3).length;
      setPlace({ section: read === 1 ? tops.length - 1 : Math.max(0, passed - 1), read });
    };
    look();
    window.addEventListener('scroll', look, { passive: true });
    window.addEventListener('resize', look);
    return () => {
      window.removeEventListener('scroll', look);
      window.removeEventListener('resize', look);
    };
  }, [day, size]);

  const goTo = (i) => {
    const heading = article.current.querySelectorAll('section > h3')[i];
    heading.focus({ preventScroll: true });
    heading.scrollIntoView();
  };

  return (
    <div className="reader" data-size={size} data-paper={paper}>
      <div className="readbar" aria-hidden="true"><i style={{ width: `${place.read * 100}%` }} /></div>
      <div className="readside">
        <nav aria-label="In this concept">
          {sections.map(([title], i) => (
            <button key={title} aria-current={i === place.section ? 'true' : undefined} onClick={() => goTo(i)}>{title}</button>
          ))}
        </nav>
        <div className="readtools">
          <p>Text size</p><Choice label="Text size" options={SIZES} value={size} choose={setSize} />
          <p>Page colour</p><Choice label="Page colour" options={PAPERS} value={paper} choose={setPaper} />
        </div>
      </div>
      <article ref={article}>
        {sections.map(([title, body, look]) => (
          <section key={title} className={look}><h3 tabIndex={-1}>{title}</h3>{body}</section>
        ))}
        <div className="nav">
          {isRead
            ? <button className="btn" onClick={() => tickTask(day, 'concept', false)}>Read. Undo?</button>
            : <button className="btn go" disabled={!progress.ready} onClick={() => tickTask(day, 'concept', true)}>Mark as read</button>}
          <a className="btn" href={dayLink(progress, day, 'problems')}>Go to the problems</a>
        </div>
      </article>
    </div>
  );
}
