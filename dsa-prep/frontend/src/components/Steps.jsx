import { Fragment, useState } from 'react';
import Icon from './Icon.jsx';

const MANY = 6; // more pages than this stand in a list beside the text

function List({ pages, at, label, isMany }) {
  const [isOpen, setOpen] = useState(false); // only small screens have the button
  return (
    <nav className={`steps${isMany ? ' many' : ''}${isOpen ? ' open' : ''}`} aria-label={label}>
      {isMany && (
        <button aria-expanded={isOpen} onClick={() => setOpen(!isOpen)}>
          <span><small>Part {at + 1} of {pages.length}</small><b>{pages[at].title}</b></span>{isOpen ? 'Close' : 'All parts'}
        </button>
      )}
      <div>
        {pages.map((p, i) => (
          <Fragment key={p.href}>
            {p.group && p.group !== pages[i - 1]?.group && <h4>{p.group}</h4>}
            <a href={p.href} title={p.title} aria-current={i === at ? 'step' : undefined} className={p.done ? 'done' : undefined}>
              <i>{p.done ? <Icon name="check" /> : i + 1}</i><span>{p.title}</span>
            </a>
          </Fragment>
        ))}
      </div>
    </nav>
  );
}

/** One long page cut into short ones, with links beside or above, and below. `pages` are { href, title, done, group }, and each new group gets a heading. */
export default function Steps({ pages, at, label, children, after }) {
  const before = pages[at - 1], next = pages[at + 1];
  return (
    <>
      <List key={`list ${at}`} pages={pages} at={at} label={label} isMany={pages.length > MANY} />
      {children}
      <div className="stepnav">
        {before ? <a className="btn" href={before.href}><Icon name="back" />Back</a> : <span />}
        {next ? <a className="btn go" href={next.href}>Next: {next.title}<Icon name="next" /></a> : after}
      </div>
    </>
  );
}
