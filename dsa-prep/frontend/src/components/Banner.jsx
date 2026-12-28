import { useEffect, useRef } from 'react';
import { unbroken } from '../domain/text.js';
import TopicArt from './TopicArt.jsx';

/** The coloured top of a page: a title, a line above it, a side slot, an optional drawing and an optional row of tabs. */
export default function Banner({ title, kicker, side, tabs, tabsLabel, tone = 'sky', art, children }) {
  const row = useRef(null);
  const open = tabs?.find((t) => t.open)?.href;
  // On a small screen the row is wider than the page, so it moves to the open tab.
  useEffect(() => {
    const tab = row.current?.querySelector('[aria-current]');
    if (tab) row.current.scrollLeft = tab.offsetLeft - (row.current.offsetWidth - tab.offsetWidth) / 2;
  }, [open]);
  return (
    <div className="banner" data-tour="banner">
      <div className={`in tone ${tone}${art ? ' drawing' : ''}`}>
        {art && <TopicArt of={art} />}
        <div className="bannerhd">
          <div>
            {kicker && <p className="kicker">{kicker}</p>}
            <h2>{typeof title === 'string' ? unbroken(title) : title}</h2>
            {children}
          </div>
          {side && <div className="side">{side}</div>}
        </div>
        {tabs && (
          <nav ref={row} className="tabs" aria-label={tabsLabel}>
            {tabs.map((t) => <a key={t.href} href={t.href} aria-current={t.open ? 'page' : undefined}>{t.label}</a>)}
          </nav>
        )}
      </div>
    </div>
  );
}
