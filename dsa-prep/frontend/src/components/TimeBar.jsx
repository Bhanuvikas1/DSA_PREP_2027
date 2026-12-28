import { timeSplit } from '../domain/plan.js';
import { useProgress } from '../state/progress.js';

export default function TimeBar({ day }) {
  const parts = timeSplit(useProgress(), day);
  if (!parts.length) return null;
  return (
    <div className="time">
      {parts.map(([minutes, label]) => <div key={label} style={{ flex: `${Math.max(minutes, 14)} 1 0` }}><b>{minutes} min</b>{label}</div>)}
    </div>
  );
}
