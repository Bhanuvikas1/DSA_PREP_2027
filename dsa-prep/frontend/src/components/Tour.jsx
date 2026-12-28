import { useEffect, useRef, useState } from 'react';
import { isNewcomer, placeCard, stopsOf } from '../domain/tour.js';
import { useAccount } from '../state/account.js';
import { useProgress } from '../state/progress.js';
import { endTour, goToStop, startTour, useTourStop, wasTourSeen } from '../state/tour.js';
import Icon from './Icon.jsx';

const SPACE_ABOVE = 90; // pixels, so that the sticky menu of a small screen does not cover the target
const EDGE = 8; // pixels of light around the target

/** The part of the page with this data-tour value. The menu has two, of which one is visible. */
const findTarget = (name) => [...document.querySelectorAll(`[data-tour="${name}"]`)].find((element) => element.getClientRects().length);

function lightAround(element) {
  const { left, top, right, bottom } = element.getBoundingClientRect();
  return {
    left: Math.max(0, left - EDGE), top: Math.max(0, top - EDGE),
    right: Math.min(document.documentElement.clientWidth, right + EDGE), bottom: Math.min(window.innerHeight, bottom + EDGE),
  };
}

/** One stop: the page behind it goes dark, except for the part that the card explains. */
function Stop({ stops, number, path }) {
  const { href, target, title, text } = stops[number];
  const dialog = useRef(null);
  const card = useRef(null);
  const [place, setPlace] = useState(null); // { light, card }
  const isLast = number === stops.length - 1;

  useEffect(() => {
    const element = dialog.current;
    element.showModal(); // this also moves the focus to the first button
    return () => element.close();
  }, []);

  // Replacing the address keeps the stops out of the browser's history.
  useEffect(() => { if (window.location.hash !== href) window.location.replace(href); }, [href]);

  useEffect(() => {
    let element = null;
    const measure = () => {
      if (target && !element?.isConnected) {
        element = findTarget(target);
        if (element) window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - SPACE_ABOVE);
      }
      const light = element?.isConnected ? lightAround(element) : null;
      const { offsetWidth: width, offsetHeight: height } = card.current;
      setPlace({ light, card: placeCard(light, { width, height }, { width: document.documentElement.clientWidth, height: window.innerHeight }) });
    };
    measure();
    const parts = new MutationObserver(() => { if (target && !element?.isConnected) measure(); }); // some pages load when they are opened
    parts.observe(document.body, { childList: true, subtree: true });
    const sizes = new ResizeObserver(measure); // the page can still grow, for example when a font arrives
    sizes.observe(document.body);
    window.addEventListener('scroll', measure);
    window.addEventListener('resize', measure);
    return () => {
      parts.disconnect();
      sizes.disconnect();
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [target, number, path]);

  const leave = () => {
    endTour();
    window.location.hash = '#/';
  };
  const next = () => (isLast ? leave() : goToStop(number + 1));
  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight' && !isLast) next();
    if (event.key === 'ArrowLeft' && number > 0) goToStop(number - 1);
  };
  const light = place?.light;
  return (
    <dialog ref={dialog} className={light ? 'tour' : 'tour dark'} aria-labelledby="tourtitle" aria-describedby="tourtext" onCancel={(e) => { e.preventDefault(); leave(); }} onKeyDown={onKeyDown}>
      {light && <div className="light" style={{ left: light.left, top: light.top, width: light.right - light.left, height: light.bottom - light.top }} />}
      <section ref={card} className="card" style={place ? place.card : { opacity: 0 }}>
        <div aria-live="polite">
          <div className="meter"><i style={{ width: `${((number + 1) / stops.length) * 100}%` }} /></div>
          <p className="sm">Step {number + 1} of {stops.length}</p>
          <h2 id="tourtitle">{title}</h2>
          <p id="tourtext">{text}</p>
        </div>
        <div className="nav">
          <button className="btn go" onClick={next}>{isLast ? 'Finish' : number ? 'Next' : 'Show me'}{!isLast && <Icon name="next" />}</button>
          {number > 0 && <button className="btn" onClick={() => goToStop(number - 1)}>Back</button>}
          {!isLast && <button className="btn quiet" onClick={leave}>{number ? 'Skip' : 'Skip the tour'}</button>}
        </div>
      </section>
    </dialog>
  );
}

/** The guided tour. It opens by itself on Home for someone who is new, and from the site guide for everyone. */
export default function Tour({ path }) {
  const progress = useProgress();
  const { loginRequired } = useAccount();
  const number = useTourStop();
  const opensByItself = progress.ready && path === '' && number === null && !wasTourSeen() && isNewcomer(progress);
  useEffect(() => { if (opensByItself) startTour(); }, [opensByItself]);
  return number === null ? null : <Stop stops={stopsOf(progress, loginRequired)} number={number} path={path} />;
}
