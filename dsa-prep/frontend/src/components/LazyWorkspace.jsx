import { Suspense, lazy } from 'react';

const Workspace = lazy(() => import('./Workspace.jsx'));

export default function LazyWorkspace({ id }) {
  return <Suspense fallback={<p className="sm">Loading the editor…</p>}><div><Workspace id={id} /></div></Suspense>;
}
