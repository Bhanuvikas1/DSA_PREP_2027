import Icon from './Icon.jsx';

/** One long page cut into short ones, with links above and below. `pages` are { href, title, done }. */
export default function Steps({ pages, at, label, children, after }) {
  const before = pages[at - 1], next = pages[at + 1];
  return (
    <>
      <nav className={pages.length > 6 ? 'steps many' : 'steps'} aria-label={label}>
        {pages.map((p, i) => (
          <a key={p.href} href={p.href} title={p.title} aria-current={i === at ? 'step' : undefined} className={p.done ? 'done' : undefined}>
            <i>{p.done ? <Icon name="check" /> : i + 1}</i><span>{p.title}</span>
          </a>
        ))}
      </nav>
      {children}
      <div className="stepnav">
        {before ? <a className="btn" href={before.href}><Icon name="back" />Back</a> : <span />}
        {next ? <a className="btn go" href={next.href}>Next: {next.title}<Icon name="next" /></a> : after}
      </div>
    </>
  );
}
