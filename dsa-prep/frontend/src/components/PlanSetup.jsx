import { useState } from 'react';
import { addDays, daysBetween, endOf, finishedLessons, isoOf, longDate, nextFreeDate, parseDate } from '../domain/plan.js';
import { paceOf, planFor, planPart } from '../domain/schedule.js';
import { DAY_CHOICES, MINUTE_CHOICES, contentsOf, hoursText } from '../domain/setup.js';
import { savePlan, useProgress } from '../state/progress.js';

const LONGEST = 365;
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const isSame = (a, b) => JSON.stringify(planPart(a)) === JSON.stringify(planPart(b));

function paceText(plan) {
  const pace = paceOf(plan);
  if (pace === 1) return 'You do one lesson a day.';
  return pace < 1 ? `A lesson takes about 2 hours, so you do about ${plural(Math.round(pace * 7), 'lesson')} a week.` : `You do about ${plural(Math.round(pace * 7), 'lesson')} a week, up to ${Math.ceil(pace)} on a day.`;
}

/** Builds a plan from the days and hours that the user has. Nothing changes until it is saved. */
export default function PlanSetup() {
  const progress = useProgress();
  const from = nextFreeDate(progress);
  const finished = finishedLessons(progress);
  const saved = { days: finished.length ? Math.max(1, daysBetween(from, endOf(progress)) + 1) : progress.planDays, dailyMinutes: progress.dailyMinutes };
  const [draft, setDraft] = useState(null); // { days, dailyMinutes }, once the user has chosen something
  const [undo, setUndo] = useState(null);
  const { days, dailyMinutes } = draft ?? saved;
  const isValid = days >= 1 && days <= LONGEST;
  const next = draft && isValid ? { ...progress, ...planFor(progress, draft, from, finished) } : progress;
  const contents = contentsOf(next);
  const end = endOf(next);
  const early = daysBetween(end, addDays(from, days - 1));
  const choose = (change) => { setDraft({ days, dailyMinutes, ...change }); setUndo(null); };
  const save = async () => {
    const before = planPart(progress);
    if (await savePlan(next)) { setDraft(null); setUndo(before); }
  };
  return (
    <div className="in planpage">
      <div className="setup">
        <section className="card">
          <h2 id="days">{finished.length ? 'How many days do you still have?' : 'How many days do you have?'}</h2>
          <div className="seg wrap" role="group" aria-labelledby="days">
            {DAY_CHOICES.map((n) => <button key={n} aria-pressed={days === n} onClick={() => choose({ days: n })}>{n} days</button>)}
          </div>
          <label>Or choose your last day, such as the day before your interview
            <input
              type="date" min={isoOf(from)} max={isoOf(addDays(from, LONGEST - 1))} value={isValid ? isoOf(addDays(from, days - 1)) : ''}
              onChange={(e) => e.target.value && choose({ days: daysBetween(from, parseDate(e.target.value)) + 1 })}
            />
          </label>
          {!isValid && <p className="warn" role="alert">Choose a day within the next year.</p>}
        </section>
        <section className="card">
          <h2 id="hours">How much time do you have a day?</h2>
          <div className="seg wrap" role="group" aria-labelledby="hours">
            {MINUTE_CHOICES.map((n) => <button key={n} aria-pressed={dailyMinutes === n} onClick={() => choose({ dailyMinutes: n })}>{hoursText(n)}</button>)}
          </div>
          <p className="soft">Choose what you can keep up on a normal day. A small plan that you finish is better than a big one that you leave.</p>
        </section>
      </div>
      <aside className="ordersave" aria-live="polite">
        <h2>{draft && !isSame(next, progress) ? 'Your new plan' : 'Your plan'}</h2>
        <p><b>{plural(contents.lessons, 'lesson')}</b> until <b>{longDate(end)}</b></p>
        <ul>
          <li>{plural(contents.topics, 'topic')} in {plural(contents.taught.length, 'pattern')}</li>
          {contents.design > 0 && <li>{plural(contents.design, 'system design session')}</li>}
          <li>{plural(contents.mocks, 'day')} for mock interviews and review</li>
          {contents.rest > 0 && <li>{plural(contents.rest, 'rest day')}</li>}
        </ul>
        <p>{paceText(next)}</p>
        {finished.length > 0 && <p>Your {plural(finished.length, 'finished lesson')} are part of it.</p>}
        {draft && early > 2 && <p>Everything fits, and you finish {plural(early, 'day')} early.</p>}
        {draft && early < -2 && <p>The shortest plan has 10 lessons, so it takes a little longer than your days.</p>}
        {contents.leftOut.length > 0 && <p className="soft">Too little time for: {contents.leftOut.join(', ')}. You find these under All days as extra lessons.</p>}
        {draft && isValid && !isSame(next, progress) && (
          <div className="nav">
            <button className="btn go" onClick={save}>Save this plan</button>
            <button className="btn" onClick={() => setDraft(null)}>Cancel</button>
          </div>
        )}
        {undo && <p role="status">Saved. <button className="link" onClick={() => { savePlan(undo); setUndo(null); }}>Undo</button></p>}
      </aside>
    </div>
  );
}
