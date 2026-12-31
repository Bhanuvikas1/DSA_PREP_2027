/** What stands in the place of a text that is not there yet. */
export default function Loading({ failed, retry }) {
  if (!failed) return <p className="card" role="status">Loading…</p>;
  return <p className="card warn" role="alert">This page could not be loaded. <button className="link" onClick={retry}>Try again</button></p>;
}
