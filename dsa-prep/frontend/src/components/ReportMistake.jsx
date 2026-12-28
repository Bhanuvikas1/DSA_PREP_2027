import { useState } from 'react';
import Icon from './Icon.jsx';
import MessageForm from './MessageForm.jsx';

/** A small button under a lesson or a problem. `target` says what the report is about, see domain/targets.js. */
export default function ReportMistake({ target }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="report">
      {open
        ? <MessageForm target={target} label="What is wrong or unclear here?" onCancel={() => setOpen(false)} />
        : <button className="link" onClick={() => setOpen(true)}><Icon name="feedback" />Report a mistake</button>}
    </div>
  );
}
