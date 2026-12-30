import { useEffect, useRef, useState } from 'react';
import { useAccount } from '../state/account.js';
import { download } from '../state/backup.js';
import { resetProgress, useProgress } from '../state/progress.js';
import { startTour } from '../state/tour.js';
import Icon from './Icon.jsx';

function Warning({ close }) {
  const { ready } = useProgress();
  const { loginRequired } = useAccount();
  const dialog = useRef(null);
  const cancel = useRef(null);
  const [{ busy, done, saved, failure }, setState] = useState({});

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    cancel.current.focus();
    return () => element.close();
  }, []);

  const attempt = async (action, result) => {
    setState({ busy: true, saved });
    try {
      await action();
      setState({ saved, ...result });
    } catch (error) {
      setState({ saved, failure: error.message });
    }
  };
  const goHome = () => {
    close();
    window.location.hash = '#/';
  };
  return (
    <dialog ref={dialog} className="warning" aria-labelledby="resettitle" onCancel={(e) => { e.preventDefault(); if (!busy) close(); }}>
      {done ? (
        <>
          <h2 id="resettitle">Your progress is reset</h2>
          <p role="status">Today is day 1 again. Would you like a short tour of the site first?</p>
          <div className="nav">
            <button className="btn" onClick={() => { goHome(); startTour(); }}><Icon name="play" />Take the tour</button>
            <button className="btn go" onClick={goHome}>Go to day 1</button>
          </div>
        </>
      ) : (
        <>
          <h2 id="resettitle">Reset all your progress?</h2>
          <p className="warn">This can&apos;t be undone.</p>
          <p><b>Deleted:</b> finished days, solved problems, confidence, notes, explanations, your code, the mistake log, Guess the pattern, system design, and your contests with their points.</p>
          <p><b>Kept:</b> your plan{loginRequired && ', your profile, your groups, the problems you added,'} and your old contest scores, which give no points. You can take every contest again.</p>
          <p>Do you want a copy? <button className="link" disabled={!ready || busy} onClick={() => attempt(download, { saved: true })}>Download my progress first</button> {saved && <span role="status">Downloaded.</span>}</p>
          {failure && <p className="warn" role="alert">{failure}</p>}
          <div className="nav">
            <button ref={cancel} className="btn" disabled={busy} onClick={close}>Cancel</button>
            <button className="btn danger" disabled={!ready || busy} onClick={() => attempt(resetProgress, { done: true })}>{busy ? 'One moment…' : 'Yes, reset everything'}</button>
          </div>
        </>
      )}
    </dialog>
  );
}

/** A button that starts again from day 1, after a warning. */
export default function ResetProgress({ className }) {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <button className={className} onClick={() => setOpen(true)}><Icon name="revision" />Reset progress</button>
      {isOpen && <Warning close={() => setOpen(false)} />}
    </>
  );
}
