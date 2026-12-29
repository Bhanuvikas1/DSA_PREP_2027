import { useState } from 'react';
import {
  DAYS, blocksOf, dateOf, dayMonth, finishedLessons, orderWarnings, rawToday, slotName, slotOf, unitOf, weeksOf, withBlocks,
} from '../domain/plan.js';
import { savePlan, useProgress } from '../state/progress.js';
import { lessonsIn, orderOf, planOf, recommendedPlan } from '../domain/schedule.js';
import Banner from '../components/Banner.jsx';
import PlanSetup from '../components/PlanSetup.jsx';
import { Paged } from '../components/Pager.jsx';

const FIXED_AT_END = 2; // the final contest and the light day close the plan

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
    return slots.length === 1 ? slotName(plan, slots[0]) : `${slotName(plan, slots[0]).replace(' ', 's ')} to ${slots[slots.length - 1]}`;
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
        {picked === null ? `Choose a ${unitOf(plan)} to move it.` : `Now choose the ${unitOf(plan)} to swap with "${DAYS[picked].title}". Choose it again to cancel.`}
      </p>
      <Paged items={weeksOf(plan)} size={5} label="Weeks" nameOf={(i) => `Weeks ${i * 5 + 1} to ${i * 5 + 5}`}>{(shown) => shown.map((week) => (
        <section className="weekrow" key={week.number}>
          <h3><span>Week {week.number}</span>{week.title}</h3>
          <div>
            {week.ids.map((id) => {
              const slot = slotOf(plan, id);
              const fixed = slot < firstSlot || slot > lessonsIn(plan) - FIXED_AT_END;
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

function Order() {
  const progress = useProgress();
  const [draft, setDraft] = useState(null); // { order }, until it is saved. A null order is the recommended one.
  const [byDay, setByDay] = useState(false);
  const plan = draft ? { ...progress, order: draft.order } : progress;
  const firstSlot = Math.max(1, rawToday(progress));
  const usual = recommendedPlan(progress, finishedLessons(progress));
  const isOwn = JSON.stringify(orderOf(plan)) !== JSON.stringify(orderOf(usual));
  const change = (order) => setDraft({ order: planOf(progress, order).order });
  const warnings = orderWarnings(plan);
  const save = async () => { if (await savePlan({ ...progress, order: draft.order })) setDraft(null); };
  const View = byDay ? Days : Topics;
  return (
    <div className={byDay ? 'in planpage bydays' : 'in planpage'}>
      <div>
        <div className="seg" role="group" aria-label="What to move">
          <button aria-pressed={!byDay} onClick={() => setByDay(false)}>Whole topics</button>
          <button aria-pressed={byDay} onClick={() => setByDay(true)}>Single {unitOf(progress)}s</button>
        </div>
        <p className="lead">
          {byDay
            ? `Swap any two ${unitOf(progress)}s, for example to get a rest day on a different date.`
            : 'Drag a topic, or use Up and Down. System design, mocks and rest days keep their dates.'}
        </p>
        {progress.ready && <View plan={plan} firstSlot={firstSlot} change={change} done={(id) => Boolean(progress.days[id]?.done)} />}
      </div>
      <aside className="ordersave">
        <h2>{draft ? 'Not saved yet' : isOwn ? 'You use your own order' : 'You use the recommended order'}</h2>
        {draft && (
          <div className="nav">
            <button className="btn go" onClick={save}>Save this order</button>
            <button className="btn" onClick={() => setDraft(null)}>Cancel</button>
          </div>
        )}
        {isOwn && <button className="link" onClick={() => setDraft({ order: usual.order })}>Go back to the recommended order</button>}
        {warnings.length > 0 && (
          <>
            <h3>Before you save, check this</h3>
            <ul>{warnings.map((w) => <li key={w}>{w}</li>)}</ul>
            <p className="soft">You can still use this order.</p>
          </>
        )}
      </aside>
    </div>
  );
}

/** How much time the user has, and in which order they learn. */
export default function PlanPage({ tab }) {
  const isOrder = tab === 'order';
  const progress = useProgress();
  return (
    <>
      <Banner tone="mint" art="path"
        title="My plan" tabsLabel="My plan"
        tabs={[{ href: '#/plan', label: 'My time', open: !isOrder }, { href: '#/plan/order', label: 'My order', open: isOrder }]}
      >
        <p>{isOrder ? 'Learn the topics in the order you want.' : 'Tell us how much time you have, and we build the plan for it.'} Your results, notes and explanations always stay.</p>
      </Banner>
      <main className="band">{progress.ready && (isOrder ? <Order /> : <PlanSetup />)}</main>
    </>
  );
}
