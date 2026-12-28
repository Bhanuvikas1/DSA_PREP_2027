import { CONTEST_MINUTES, OPEN_AT } from '../domain/contests.js';
import { CARDS_A_DAY } from '../domain/drill.js';
import { LAST_DAY, dayLink, todayOf } from '../domain/plan.js';
import { BUCKETS } from '../domain/revision.js';
import { useProgress } from '../state/progress.js';
import { startTour } from '../state/tour.js';
import Banner from '../components/Banner.jsx';
import Icon from '../components/Icon.jsx';

/** What the site offers, as [heading, [[icon, title, text, address, link]]]. */
const partsOf = (progress) => [
  ['Learn', [
    ['today', 'Your day', 'Each day has one topic and a short list of tasks, for about two hours. Every seventh day is for rest or review.', dayLink(progress, todayOf(progress)), 'Open today'],
    ['start', 'Start here', 'New to data structures and algorithms? Ten short pages explain the basics from zero.', '#/start', 'Read the basics'],
    ['article', 'Concepts', 'Every topic has ten short pages: the idea, an example, the steps, the code, the cost, and common mistakes.', '#/days', 'See all topics'],
    ['design', 'System design', 'Fourteen sessions on how large systems are built, with videos and articles.', '#/design', 'See the sessions'],
  ]],
  ['Practise', [
    ['code', 'Code editor', 'Write your solution in Java, Python, C#, C or C++, and run it against tests. You find it under each problem.', dayLink(progress, 1, 'problems/1'), 'Open a problem'],
    ['contests', 'Contests', `Three new problems in ${CONTEST_MINUTES} minutes. A contest opens when ${OPEN_AT}% of its topic is done, and you can take it once.`, '#/contests', 'See the contests'],
    ['drill', 'Guess the pattern', `${CARDS_A_DAY} short problems a day. You only choose the right idea, without writing code.`, '#/drill', 'Play today\u2019s cards'],
  ]],
  ['Remember', [
    ['revision', 'Revision', `Problems come back after ${BUCKETS.revisit.days} days when you felt unsure, and after ${BUCKETS.confident.days} days when you felt confident.`, '#/revision', 'Open revision'],
    ['close', 'Mistake log', 'When you get stuck, write one line about the reason. You see your most common mistakes here.', '#/revision/mistakes', 'Open the log'],
    ['solved', 'Solved problems', 'All the code you have submitted, next to your own explanations.', '#/solved', 'See your solutions'],
  ]],
  ['Make it yours', [
    ['plan', 'Your own order', 'Learn the topics in a different order. You can always go back to the recommended one.', '#/plan', 'Change the order'],
    ['account', 'Your data', 'Download everything you have entered, or load it again.', '#/account', 'Open the page'],
    ['feedback', 'Feedback', 'Tell us what is missing or hard to understand. For a mistake, use the button under the lesson or problem.', '#/feedback', 'Write to us'],
  ]],
];

/** Everything the site offers on one page, and the way into the tour. */
export default function GuidePage() {
  const progress = useProgress();
  return (
    <>
      <Banner title="Site guide" side={<button className="btn go" disabled={!progress.ready} onClick={startTour}><Icon name="play" />Start the tour</button>}>
        <p>Everything you can do in your {LAST_DAY} days. The tour shows you the most important parts in two minutes.</p>
      </Banner>
      <main className="band"><div className="in stack">
        {partsOf(progress).map(([heading, parts]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <div className="cards offers">
              {parts.map(([icon, title, text, href, link]) => (
                <div className="card" key={title}><h3><Icon name={icon} />{title}</h3><p>{text}</p><a href={href}>{link}</a></div>
              ))}
            </div>
          </section>
        ))}
      </div></main>
    </>
  );
}
