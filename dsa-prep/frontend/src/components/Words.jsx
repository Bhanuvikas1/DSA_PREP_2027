import { Inline } from './Text.jsx';

/** The words a page needs, each as [term, meaning]. */
export default function Words({ words }) {
  return (
    <aside className="words">
      <h4>Words you need</h4>
      <dl>{words.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd><Inline text={meaning} /></dd></div>)}</dl>
    </aside>
  );
}
