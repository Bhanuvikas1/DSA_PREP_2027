import { CARDS_A_DAY, answeredToday } from '../domain/drill.js';
import { contestPhase, contestsInOrder } from '../domain/contests.js';
import { todayOf, todoOf, totals } from '../domain/plan.js';
import { dueProblems } from '../domain/revision.js';
import { useMenu } from '../state/menu.js';
import { useProgress } from '../state/progress.js';
import Icon from './Icon.jsx';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** What waits for the user on a page, by the name of its icon. Pages without news keep their usual text. */
function waitingOf(progress) {
  const today = todayOf(progress);
  const left = progress.days[today]?.done ? 0 : todoOf(progress, today).filter((item) => !item.done).length;
  const due = dueProblems(progress).length;
  const cards = CARDS_A_DAY - answeredToday(progress).length;
  const open = contestsInOrder(progress).filter((c) => ['open', 'running'].includes(contestPhase(progress, c))).length;
  const { solved } = totals(progress);
  return {
    today: left > 0 && `${plural(left, 'task')} left today`,
    contests: open > 0 && `${plural(open, 'contest')} open for you`,
    drill: cards > 0 && `${plural(cards, 'short problem')} for today`,
    revision: due > 0 && `${plural(due, 'problem')} to solve again`,
    solved: solved > 0 && `${plural(solved, 'problem')} so far`,
  };
}

/** Every page of the site, with what it is for. */
export default function Options() {
  const progress = useProgress();
  const { sections, news } = useMenu();
  const waiting = progress.ready ? waitingOf(progress) : {};
  return (
    <section className="everything" data-tour="options">
      <h2>Everything you can do</h2>
      <div>
        {sections.filter((section) => section.title !== 'Home').map(({ title, pages }) => (
          <div className="card practice" key={title}>
            <h3>{title}</h3>
            <ul>
              {pages.map(([to, label, icon, about]) => {
                const [count, what] = news[to] ?? [0];
                const text = count > 0 ? `${count} ${what}` : waiting[icon];
                return <li key={to}><a href={`#/${to}`}><Icon name={icon} /><span><b>{label}</b><small className={text ? 'waits' : undefined}>{text || about}</small></span></a></li>;
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
