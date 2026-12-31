// The long texts of the lessons. There is one file for each day, and it loads when it is opened.
import { useEffect, useState } from 'react';

const byDay = (files) => Object.fromEntries(Object.entries(files).map(([path, load]) => [/(\d+)\.json$/.exec(path)[1], load]));
/** Lessons that explain one pattern in depth. */
export const WORKED = byDay(import.meta.glob('../content/worked/*.json', { import: 'default' }));
/** The new problems of a day with their tests and answers, by id. */
export const PRACTICE_TEXTS = byDay(import.meta.glob('../content/practice/*.json', { import: 'default' }));

const INTERVIEW_TEXTS = byDay(import.meta.glob('../content/interview/*.json', { import: 'default' }));
/** The files that hold the long texts of such a problem. */
export const textsFor = ({ isInterview }) => (isInterview ? INTERVIEW_TEXTS : PRACTICE_TEXTS);

/** Loads the file of a day. Returns { text }, { failed, retry }, or {} while it loads or if there is no such file. */
export function useText(files, day) {
  const [state, setState] = useState({});
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    let isOpen = true;
    files[day]?.().then((text) => isOpen && setState({ day, text }), () => isOpen && setState({ day, failed: true }));
    return () => { isOpen = false; };
  }, [files, day, turn]);
  if (state.day !== day) return {};
  return state.failed ? { failed: true, retry: () => { setState({}); setTurn(turn + 1); } } : state;
}
