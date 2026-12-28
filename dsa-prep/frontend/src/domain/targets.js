// What a reported mistake is about: concept/<day>/<page>, problem/<id>, design/<session>/<page> or start/<page>.
// It uses the ids of the plan, not the dates, because every user can have another order.
import design from '../content/design.json';
import { DAYS, dayLink, dayOfSession } from './plan.js';
import { aboutProblem, isKnownProblem } from './problems.js';

/** Returns { title, href } for the owner's own plan, or null for general feedback or something unknown. */
export function aboutTarget(progress, target) {
  const [kind, id, page = 1] = (target ?? '').split('/');
  if (kind === 'concept' && DAYS[id]) return { title: `Concept: ${DAYS[id].title}, page ${page}`, href: dayLink(progress, id, `concept/${page}`) };
  if (kind === 'problem' && isKnownProblem(id)) return aboutProblem(progress, id);
  const session = kind === 'design' && design.sessions[id - 1];
  if (session) return { title: `System design: ${session.topic}, page ${page}`, href: dayLink(progress, dayOfSession(session.n), `session/${page}`) };
  if (kind === 'start') return { title: `Start here, page ${id}`, href: `#/start/${id}` };
  return null;
}
