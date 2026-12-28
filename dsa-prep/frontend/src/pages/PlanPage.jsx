import { useState } from 'react';
import {
  DAYS, LAST_DAY, blocksOf, dateOf, dayMonth, orderWarnings, rawToday, slotOf, weeksOf, withBlocks,
} from '../domain/plan.js';
import { savePlan, useProgress } from '../state/progress.js';
import { orderOf, planOf } from '../domain/schedule.js';
import Banner from '../components/Banner.jsx';
import { Paged } from '../components/Pager.jsx';

const LAST_FREE = LAST_DAY - 2; // the final mock and the light day close the plan

function Topics({ plan, firstSlot, change }) {
  const [dragged, setDragged] = useState(null);
  const blocks = blocksOf(plan, firstSlot);
  const move = (from, to) => {
    const next = [...blocks];
    next.splice(to, 0, ...next.splice(from, 1));
    change(withBlocks(plan, firstSlot, next));
  };
  const daysText = (ids) => {
    const slots = ids.map((id) => slotOf(plan, id));
    return slots.length === 1 ? `Day ${slots[0]}` : `Days ${slots[0]} to ${slots[slots.length - 1]}`;
  };
  return (
    <ol className="blocks">
      {blocks.map((b, i) => (
        <li
          key={b.key} draggable className={dragged === i ? 'dragged' : undefined}
          onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; setDragged(i); }} onDragEnd={() => setDragged(null)}
          onDragOver={(e) => { if (dragged !== null) e.preventDefault(); }}
          onDrop={(e) => { e.preventDefault(); if (dragged !== null && dragged !== i) move(dragged, i); setDragged(null); }}
        >
          <span><b>{b.name}</b><small>{daysText(b.ids)}, {b.ids.length} {b.ids.length === 1 ? 'topic' : 'topics'}</small></span>
          <button className="btn" disabled={i === 0} aria-label={`Move ${b.name} up`} onClick={() => move(i, i - 1)}>Up</button>
          <button className="btn" disabled={i === blocks.length - 1} aria-label={`Move ${b.name} down`} onClick={() => move(i, i + 1)}>Down</button>
        </li>
      ))}
    </ol>
  );
}

function Days({ plan, done, firstSlot, change }) {
  const [picked, setPicked] = useState(null);
  const order = orderOf(plan);
  const swap = (a, b) => {
    const next = [...order];
    next[slotOf(plan, a) - 1] = b;
    next[slotOf(plan, b) - 1] = a;
    change(next);
    setPicked(null);
  };
  const choose = (id) => {
    if (picked === null) setPicked(id);
    else if (picked === id) setPicked(null);
    else swap(picked, id);
  };
  return (
    <>
      <p className="picked" role="status">
        {picked === null ? 'Choose a day to move it.' : `Now choose the day to swap with "${DAYS[picked].title}". Choose it again to cancel.`}
      </p>
      <Paged items={weeksOf(plan)} size={5} label="Weeks" nameOf={(i) => `Weeks ${i * 5 + 1} to ${i * 5 + 5}`}>{(shown) => shown.map((week) => (
        <section className="weekrow" key={week.number}>
          <h3><span>Week {week.number}</span>{week.title}</h3>
          <div>
            {week.ids.map((id) => {
              const slot = slotOf(plan, id);
              const fixed = slot < firstSlot || slot > LAST_FREE;
              return (
                <button
                  key={id} disabled={fixed} aria-pressed={picked === id} draggable={!fixed}
                  className={`${DAYS[id].kind}${done(id) ? ' done' : ''}`} onClick={() => choose(id)}
                  onDragStart={() => setPicked(id)} onDragEnd={() => setPicked(null)}
                  onDragOver={(e) => { if (picked !== null) e.preventDefault(); }}
                  onDrop={(e) => { e.preventDefault(); if (picked !== null && picked !== id) swap(picked, id); }}
                >
                  <span><b>{slot}</b>{dayMonth(dateOf(plan, id))}</span>{DAYS[id].title}
                </button>
              );
            })}
          </div>
        </section>
      ))}</Paged>
    </>
  );
}

export default function PlanPage() {
  const progress = useProgress();
  const [draft, setDraft] = useState(null); // { order }, until it is saved. A null order is the recommended one.
  const [byDay, setByDay] = useState(false);
  const plan = draft ? { ...progress, order: draft.order } : progress;
  const firstSlot = Math.max(1, rawToday(progress));
  const change = (order) => setDraft({ order: planOf(progress.startDate, order).order });
  const warnings = orderWarnings(plan);
  const save = async () => { if (await savePlan({ startDate: progress.startDate, order: draft.order })) setDraft(null); };
  const View = byDay ? Days : Topics;
  return (
    <>
      <Banner title="My order">
        <p>Learn the topics in the order you want. Your results, notes and explanations stay with each topic when it moves.</p>
      </Banner>
      <main className="band"><div className={byDay ? 'in planpage bydays' : 'in planpage'}>
        <div>
          <div className="seg" role="group" aria-label="What to move">
            <button aria-pressed={!byDay} onClick={() => setByDay(false)}>Whole topics</button>
            <button aria-pressed={byDay} onClick={() => setByDay(true)}>Single days</button>
          </div>
          <p className="lead">
            {byDay
              ? 'Swap any two days, for example to get a rest day on a different date.'
              : 'Drag a topic, or use Up and Down. System design, mocks and rest days keep their dates.'}
          </p>
          {progress.ready && <View plan={plan} firstSlot={firstSlot} change={change} done={(id) => Boolean(progress.days[id]?.done)} />}
        </div>
        <aside className="ordersave">
          <h2>{draft ? 'Not saved yet' : plan.order ? 'You use your own order' : 'You use the recommended order'}</h2>
          {draft && (
            <div className="nav">
              <button className="btn go" onClick={save}>Save this order</button>
              <button className="btn" onClick={() => setDraft(null)}>Cancel</button>
            </div>
          )}
          {plan.order && <button className="link" onClick={() => setDraft({ order: null })}>Go back to the recommended order</button>}
          {warnings.length > 0 && (
            <>
              <h3>Before you save, check this</h3>
              <ul>{warnings.map((w) => <li key={w}>{w}</li>)}</ul>
              <p className="soft">You can still use this order.</p>
            </>
          )}
        </aside>
      </div></main>
    </>
  );
}
