import { useId, useState } from 'react';
import { sendMessage } from '../api/site.js';

/** Sends a message to the owner of the site. `target` is null for general feedback. */
export default function MessageForm({ target, label, onCancel }) {
  const field = useId();
  const [text, setText] = useState('');
  const [state, setState] = useState({}); // { busy }, { sent } or { problem }
  const send = async (e) => {
    e.preventDefault();
    setState({ busy: true });
    try {
      await sendMessage(target, text);
      setText('');
      setState({ sent: true });
    } catch (error) {
      setState({ problem: error.message });
    }
  };
  if (state.sent) {
    return <p className="sent" role="status">Thank you. Your message was sent. <button className="link" onClick={() => setState({})}>Send another</button></p>;
  }
  return (
    <form className="message" onSubmit={send}>
      <label htmlFor={field} className="strong">{label}</label>
      <textarea id={field} required maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} />
      {state.problem && <p className="warn" role="alert">{state.problem}</p>}
      <div className="nav">
        <button className="btn go" disabled={state.busy || !text.trim()}>{state.busy ? 'Sending…' : 'Send'}</button>
        {onCancel && <button type="button" className="btn" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
