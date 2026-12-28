import { useState } from 'react';
import { shortDate } from '../domain/plan.js';

const MEASURES = { active: 'Active users', signUps: 'Sign-ups', submissions: 'Submitted programs' };

/** "2026-12-28" as that day, wherever the reader is. */
const dayOf = (text) => new Date(`${text}T00:00`);

/** One bar for each day. Pointing at a day, or moving to it with the arrow keys, shows its number. */
export default function DailyChart({ days }) {
  const [measure, setMeasure] = useState('active');
  const [chosen, setChosen] = useState(null);
  const top = Math.max(...days.map((d) => d[measure]));
  const total = days.reduce((sum, d) => sum + d[measure], 0);
  const shown = days[chosen ?? days.length - 1];
  const move = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setChosen(Math.min(days.length - 1, Math.max(0, (chosen ?? days.length - 1) + step)));
  };
  const midnight = new Date(`${days[0].day}T00:00Z`).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  return (
    <section className="card">
      <div className="charthd">
        <h2>The last {days.length} days</h2>
        <div className="seg" role="group" aria-label="What to show">
          {Object.entries(MEASURES).map(([key, name]) => <button key={key} aria-pressed={measure === key} onClick={() => setMeasure(key)}>{name}</button>)}
        </div>
      </div>
      <p className="reading-out" aria-live="polite"><b>{shown[measure]}</b> on {shortDate(dayOf(shown.day))}</p>
      <div className="plot">
        <span>{top}</span><span>0</span>
        <div className="bars" role="group" tabIndex={0} aria-label={`${MEASURES[measure]} for each day. Use the arrow keys.`} onKeyDown={move} onPointerLeave={() => setChosen(null)}>
          {days.map((d, i) => (
            <span key={d.day} className={d === shown ? 'on' : undefined} onPointerEnter={() => setChosen(i)}>
              <i style={{ height: `${top ? (d[measure] / top) * 100 : 0}%` }} />
            </span>
          ))}
        </div>
        <p><span>{shortDate(dayOf(days[0].day))}</span><span>{shortDate(dayOf(days[days.length - 1].day))}</span></p>
      </div>
      {!total && <p>Nothing to show in these days yet.</p>}
      <p className="soft">{measure === 'active' && 'Active users are counted from the day this page was added. '}{midnight !== '00:00' && `A day starts at ${midnight} your time.`}</p>
      <details>
        <summary>Show as a table</summary>
        <table className="daily">
          <thead><tr><th>Day</th>{Object.values(MEASURES).map((name) => <th key={name}>{name}</th>)}</tr></thead>
          <tbody>{[...days].reverse().map((d) => <tr key={d.day}><td>{shortDate(dayOf(d.day))}</td>{Object.keys(MEASURES).map((key) => <td key={key}>{d[key]}</td>)}</tr>)}</tbody>
        </table>
      </details>
    </section>
  );
}
