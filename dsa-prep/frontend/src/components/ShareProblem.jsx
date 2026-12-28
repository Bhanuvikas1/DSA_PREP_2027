import { useState } from 'react';
import { sendGroupMessage } from '../api/groups.js';
import { groupLink } from '../domain/groups.js';
import { useGroups } from '../state/groups.js';
import Icon from './Icon.jsx';

/** Sends a problem to the chat of a study group. It is only there for users who are in a group. */
export default function ShareProblem({ id }) {
  const groups = useGroups();
  const [open, setOpen] = useState(false);
  const [state, setState] = useState({}); // { sentTo } or { problem }
  if (!groups?.length) return null;
  const share = (group) => sendGroupMessage(group.id, '', id).then(() => { setOpen(false); setState({ sentTo: group }); }, (error) => setState({ problem: error.message }));
  if (state.sentTo) return <p className="report" role="status">Shared. <a href={groupLink(state.sentTo.id)}>Open the chat of {state.sentTo.name}</a></p>;
  return (
    <div className="report">
      <button className="link" aria-expanded={open} onClick={() => (groups.length === 1 ? share(groups[0]) : setOpen(!open))}><Icon name="groups" />{groups.length === 1 ? `Share it in ${groups[0].name}` : 'Share it in a group'}</button>
      {open && <div className="nav">{groups.map((g) => <button className="btn" key={g.id} onClick={() => share(g)}>{g.name}</button>)}</div>}
      {state.problem && <p className="warn" role="alert">{state.problem}</p>}
    </div>
  );
}
