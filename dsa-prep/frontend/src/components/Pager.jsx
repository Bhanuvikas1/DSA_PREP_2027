import { useState } from 'react';
import Icon from './Icon.jsx';

/** Buttons for a long list. `at` counts from 0. `nameOf` gives the text of a page button. */
export default function Pager({ at, count, onChange, label, nameOf = (i) => i + 1 }) {
  if (count < 2) return null;
  return (
    <nav className="pager" aria-label={label}>
      <button className="btn" disabled={at === 0} onClick={() => onChange(at - 1)}><Icon name="back" />Back</button>
      <div>
        {Array.from({ length: count }, (_, i) => (
          <button key={i} aria-current={i === at ? 'page' : undefined} onClick={() => onChange(i)}>{nameOf(i)}</button>
        ))}
      </div>
      <button className="btn" disabled={at === count - 1} onClick={() => onChange(at + 1)}>Next<Icon name="next" /></button>
    </nav>
  );
}

/** Shows a list in pages of `size`. `children` gets the items of the open page. */
export function Paged({ items, size, label, start = 0, nameOf, children }) {
  const [chosen, setAt] = useState(start);
  const count = Math.ceil(items.length / size);
  const at = Math.max(0, Math.min(chosen, count - 1)); // the list can become shorter
  return (
    <>
      {children(items.slice(at * size, (at + 1) * size))}
      <Pager at={at} count={count} onChange={setAt} label={label} nameOf={nameOf} />
    </>
  );
}
