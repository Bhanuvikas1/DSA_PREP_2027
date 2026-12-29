import TopicArt, { toneOf } from './TopicArt.jsx';

/** The coloured picture on top of a card about a topic. */
export default function Cover({ of: name, tone = toneOf(name) }) {
  return <span className={`cover tone ${tone}`}><TopicArt of={name} /></span>;
}
