import { useEffect, useRef } from 'react';

/** The top of a page: a title, a line above it, a side slot and an optional row of tabs. */
export default function Banner({ title, kicker, side, tabs, tabsLabel, children }) {
  const row = useRef(null);
  const open = tabs?.find((t) => t.open)?.href;
  // On a small screen the row is wider than the page, so it moves to the open tab.
  useEffect(() => {
    const tab = row.current?.querySelector('[aria-current]');
    if (tab) row.current.scrollLeft = tab.offsetLeft - (row.current.offsetWidth - tab.offsetWidth) / 2;
  }, [open]);
  return (
    <div className={tabs ? 'banner tabbed' : 'banner'} data-tour="banner">
      <div className="in">
        <div className="bannerhd">
          <div>
            {kicker && <p>{kicker}</p>}
            <h2>{title}</h2>
            {children}
          </div>
          {side}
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
