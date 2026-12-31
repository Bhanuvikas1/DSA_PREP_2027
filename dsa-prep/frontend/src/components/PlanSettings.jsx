import { useEffect, useRef, useState } from 'react';
import {
  addDays, byPattern, continueDate, daysBetween, daysSinceStart, endOf, finishedLessons, isoOf, longDate, nextFreeDate, parseDate,
} from '../domain/plan.js';
import {
  continueWith, orderOf, paceOf, planFor, planPart, recommendedPlan, withStart,
} from '../domain/schedule.js';
import { DAY_CHOICES, MINUTE_CHOICES, contentsOf, hoursText } from '../domain/setup.js';
import { savePlan, useProgress } from '../state/progress.js';
import Look from './Look.jsx';
import PlanOrder from './PlanOrder.jsx';
import ResetProgress from './ResetProgress.jsx';

const LONGEST = 365;
const NEXT_TOPICS = 3; // in the text about the order
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const isSame = (a, b) => JSON.stringify(planPart(a)) === JSON.stringify(planPart(b));

function paceText(plan) {
  const pace = paceOf(plan);
  if (pace === 1) return 'You do one lesson a day.';
  return pace < 1 ? `A lesson takes about 2 hours, so you do about ${plural(Math.round(pace * 7), 'lesson')} a week.` : `You do about ${plural(Math.round(pace * 7), 'lesson')} a week, up to ${Math.ceil(pace)} on a day.`;
}

function orderText(progress) {
  const isOwn = JSON.stringify(orderOf(progress)) !== JSON.stringify(orderOf(recommendedPlan(progress, finishedLessons(progress))));
  const next = byPattern(progress).filter((p) => p.solved < p.total).slice(0, NEXT_TOPICS).map((p) => p.name);
  return `${isOwn ? 'Your own order' : 'The recommended order'}.${next.length ? ` Next: ${next.join(', ')}.` : ''}`;
}

/** What the plan holds. While the user changes something, it shows the new plan and the button to save it. */
function Summary({ plan, isNew, finished, notes, save, cancel, undo }) {
  const contents = contentsOf(plan);
  return (
    <aside className="ordersave" aria-live="polite">
      <h3>{isNew ? 'Your new plan' : 'What your plan holds'}</h3>
      <p><b>{plural(contents.lessons, 'lesson')}</b> until <b>{longDate(endOf(plan))}</b></p>
      <ul>
        <li>{plural(contents.topics, 'topic')} in {plural(contents.taught.length, 'pattern')}</li>
        {contents.design > 0 && <li>{plural(contents.design, 'system design session')}</li>}
        <li>{plural(contents.mocks, 'day')} for mock interviews and review</li>
        {contents.rest > 0 && <li>{plural(contents.rest, 'rest day')}</li>}
      </ul>
      <p>{paceText(plan)}</p>
      {finished > 0 && <p>Your {plural(finished, 'finished lesson')} {finished === 1 ? 'is' : 'are'} part of it.</p>}
      {notes.map((note) => <p key={note}>{note}</p>)}
      {contents.leftOut.length > 0 && <p className="soft">Too little time for: {contents.leftOut.join(', ')}. You find these under All days as extra lessons.</p>}
      {isNew && (
        <div className="nav">
          <button className="btn go" onClick={save}>Save this plan</button>
          <button className="btn" onClick={cancel}>Cancel</button>
        </div>
      )}
      {undo && <p role="status">Saved. <button className="link" onClick={undo}>Undo</button></p>}
    </aside>
  );
}

const Row = ({ title, about, children }) => <div className="setting" role="group" aria-label={title}><div><b>{title}</b>{about && <small>{about}</small>}</div><div>{children}</div></div>;

/** Everything a user can set, in one place. The dates and hours change nothing until they are saved. `opensOrder` shows the topics at once. */
export default function PlanSettings({ opensOrder }) {
  const progress = useProgress();
  const finished = finishedLessons(progress);
  const isRunning = daysSinceStart(progress) > 0 || finished.length > 0;
  const free = nextFreeDate(progress);
  const earliest = daysSinceStart(progress) < 0 ? new Date() : free;
  const current = continueDate(progress);
  const saved = { from: isoOf(current), days: finished.length ? Math.max(1, daysBetween(current, endOf(progress)) + 1) : progress.planDays, dailyMinutes: progress.dailyMinutes };
  const [draft, setDraft] = useState(null); // the same as `saved`, once the user has chosen something
  const [undo, setUndo] = useState(null);
  const [isOrderOpen, setOrderOpen] = useState(Boolean(opensOrder));
  const order = useRef(null);
  useEffect(() => { if (opensOrder) order.current?.scrollIntoView({ block: 'start' }); }, [opensOrder, progress.ready]);
  const { from, days, dailyMinutes } = draft ?? saved;
  const problem = from < isoOf(earliest) ? `Choose ${isoOf(earliest) === isoOf(new Date()) ? 'today' : 'tomorrow'} or a later date.` : days < 1 || days > LONGEST ? 'Choose a last day within a year after the start.' : null;
  const first = parseDate(from);
  const isMoved = days === saved.days && dailyMinutes === saved.dailyMinutes; // only the date changes, so every lesson stays
  const build = () => {
    if (!isMoved) return planFor(progress, { days, dailyMinutes }, first, finished);
    return isRunning ? continueWith(progress, first, finished) : withStart(progress, from);
  };
  const next = draft && !problem && !(isMoved && from === saved.from) ? { ...progress, ...build() } : progress;
  const isNew = Boolean(draft) && !problem && !isSame(next, progress);
  const lastDay = isNew && isMoved ? endOf(next) : addDays(first, days - 1);
  const early = isNew && !isMoved ? daysBetween(endOf(next), lastDay) : 0;
  const choose = (change) => { setDraft({ from, days, dailyMinutes, ...change }); setUndo(null); };
  const save = async () => {
    const before = planPart(progress);
    if (await savePlan(next)) { setDraft(null); setUndo(before); }
  };
  return (
    <section className="card settings" data-tour="plan">
      <h2>Your settings</h2>
      <div className="planpage">
        <div>
          <Row title={isRunning ? 'Continue on' : 'Start date'} about={isRunning ? 'Choose a later date to take a break' : 'Today or any later day'}>
            <input
              type="date" aria-label={isRunning ? 'Continue on' : 'Start date'} min={isoOf(earliest)} value={from} disabled={!progress.ready}
              onChange={(e) => e.target.value && choose({ from: e.target.value })}
            />
          </Row>
          <Row title={finished.length ? 'Days left' : 'How many days'} about="Or choose the last day, such as the day before your interview">
            <div className="seg wrap">
              {DAY_CHOICES.map((n) => <button key={n} disabled={!progress.ready} aria-pressed={days === n} onClick={() => choose({ days: n })}>{n} days</button>)}
            </div>
            <input
              type="date" aria-label="Last day" min={from} max={isoOf(addDays(first, LONGEST - 1))} value={isoOf(lastDay)} disabled={!progress.ready}
              onChange={(e) => e.target.value && choose({ days: daysBetween(first, parseDate(e.target.value)) + 1 })}
            />
          </Row>
          <Row title="Time a day" about="What you can keep up on a normal day">
            <div className="seg wrap">
              {MINUTE_CHOICES.map((n) => <button key={n} disabled={!progress.ready} aria-pressed={dailyMinutes === n} onClick={() => choose({ dailyMinutes: n })}>{hoursText(n)}</button>)}
            </div>
          </Row>
          {problem && <p className="warn" role="alert">{problem}</p>}
        </div>
        <Summary
          plan={next} isNew={isNew} finished={finished.length} save={save} cancel={() => setDraft(null)}
          notes={[early > 2 && `Everything fits, and you finish ${plural(early, 'day')} early.`, early < -2 && 'The shortest plan has 10 lessons, so it takes a little longer than your days.'].filter(Boolean)}
          undo={undo && (() => { savePlan(undo); setUndo(null); })}
        />
      </div>
      <div className="more">
        <Row title="Order of topics" about={orderText(progress)}>
          <button className="btn" disabled={!progress.ready} aria-expanded={isOrderOpen} onClick={() => setOrderOpen(!isOrderOpen)}>{isOrderOpen ? 'Close the list' : 'Change the order'}</button>
        </Row>
        <Row title="Look" about="Theme and colour of the site"><Look /></Row>
        <Row title="Start again" about="Deletes your progress, after a warning"><ResetProgress className="btn danger" /></Row>
      </div>
      {isOrderOpen && progress.ready && <div className="order" ref={order}><h3>Order of topics</h3><PlanOrder key={JSON.stringify(planPart(progress))} /></div>}
    </section>
  );
}
