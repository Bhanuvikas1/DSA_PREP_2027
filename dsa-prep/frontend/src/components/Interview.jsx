import { OPEN_AT } from '../domain/contests.js';
import { QUESTIONS, TOPIC_COUNT, missingTopics, randomQuestion } from '../domain/interview.js';
import { practiceLink } from '../domain/practice.js';
import { useProgress } from '../state/progress.js';
import Icon from './Icon.jsx';

/** Opens a question by chance. `questions` are the ones to choose from. */
export function RandomButton({ questions = QUESTIONS, openId }) {
  const progress = useProgress();
  const open = () => { window.location.hash = practiceLink(randomQuestion(progress, questions, openId).id); };
  return <button className="btn go" disabled={!questions.some((q) => q.id !== openId)} onClick={open}><Icon name="interview" />Random question</button>;
}

/** Says what is missing until interview practice opens. */
export function InterviewLock() {
  const missing = missingTopics(useProgress());
  const ready = TOPIC_COUNT - missing.length;
  return (
    <section className="card topiclock">
      <h2><Icon name="lock" />Finish your topics first</h2>
      <p>These questions mix all patterns. They open when at least {OPEN_AT}% of every topic is done. So far, {ready} of {TOPIC_COUNT} topics are ready.</p>
      <span className="meter" role="img" aria-label={`${ready} of ${TOPIC_COUNT} topics are ready`}><i style={{ width: `${(ready / TOPIC_COUNT) * 100}%` }} /></span>
      <h3>Still to do</h3>
      <ul className="topicsleft">{missing.map((t) => <li key={t.name}><a href={t.href}>{t.name}</a><span>{t.percent}%</span></li>)}</ul>
    </section>
  );
}
