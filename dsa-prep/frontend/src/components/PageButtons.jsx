import { CARDS_A_DAY, answeredToday } from '../domain/drill.js';
import { contestPhase, contestsInOrder } from '../domain/contests.js';
import { dueProblems } from '../domain/revision.js';
import { useMenu } from '../state/menu.js';
import { useProgress } from '../state/progress.js';
import Icon from './Icon.jsx';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** What waits for the user on a page, by the name of its icon. Pages without news keep their usual text. */
function waitingOf(progress) {
  const due = dueProblems(progress).length;
  const cards = CARDS_A_DAY - answeredToday(progress).length;
  const open = contestsInOrder(progress).filter((c) => ['open', 'running'].includes(contestPhase(progress, c))).length;
  return {
    contests: open > 0 && `${plural(open, 'contest')} open for you`,
    drill: cards > 0 && `${plural(cards, 'short problem')} for today`,
    revision: due > 0 && `${plural(due, 'problem')} to solve again`,
  };
}

const SHOWN = ['plan', 'days', 'patterns', 'revision', 'contests', 'drill', 'design', 'groups', 'community'];
const COUNT = 8; // two full rows. Without accounts there are no groups, and Community takes the place.

/** Big buttons on Home. Each opens a page, and says what waits there. */
export default function PageButtons() {
  const progress = useProgress();
  const { sections, news } = useMenu();
  const waiting = progress.ready ? waitingOf(progress) : {};
  const pages = sections.flatMap((section) => section.pages);
  return (
    <nav className="pagebuttons" aria-label="Open a page" data-tour="buttons">
      {SHOWN.map((address) => pages.find(([to]) => to === address)).filter(Boolean).slice(0, COUNT).map(([to, label, icon, about]) => {
        const [count, what] = news[to] ?? [0];
        const text = count > 0 ? `${count} ${what}` : waiting[icon];
        return <a key={to} className="card" href={`#/${to}`}><Icon name={icon} /><span><b>{label}</b><small className={text ? 'waits' : undefined}>{text || about}</small></span></a>;
      })}
    </nav>
  );
}
