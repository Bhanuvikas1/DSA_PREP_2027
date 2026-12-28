// Saves all progress to a file, and loads such a file again.
import { latestProgress, load } from './progress.js';

const KINDS = ['days', 'problems', 'design', 'tasks', 'words', 'code', 'contests', 'mistakes', 'cards'];
const AT_ONCE = 6;

export function download() {
  const { startDate, order, ...rest } = latestProgress();
  const data = { app: 'dsa-prep', version: 1, startDate, order, ...Object.fromEntries(KINDS.map((k) => [k, rest[k]])) };
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
  link.download = `dsa-prep-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

/** Returns the saved items of a file as [path, value], or throws an error with a message for the user. */
export async function readFile(file) {
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch {
    throw new Error('This file can\'t be read. Choose a file that you downloaded here.');
  }
  if (data?.app !== 'dsa-prep' || data.version !== 1) throw new Error('This is not a progress file of this site.');
  return [
    ['plan', { startDate: data.startDate, order: data.order }],
    ...KINDS.flatMap((kind) => Object.entries(data[kind] ?? {}).map(([id, value]) => [`${kind}/${encodeURIComponent(id)}`, value])),
  ];
}

/** Saves the items on top of what is there. Returns how many the server refused, such as contests that were already taken. */
export async function restore(items) {
  const waiting = [...items];
  let refused = 0;
  const work = async () => {
    for (let item = waiting.shift(); item; item = waiting.shift()) {
      const [path, value] = item;
      const response = await fetch(`/api/${path}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(value) });
      if (response.status === 401 || response.status >= 500) throw new Error('The site stopped answering. Load the file again to finish.');
      if (!response.ok) refused += 1;
    }
  };
  try {
    await Promise.all(Array.from({ length: AT_ONCE }, work));
  } finally {
    await load();
  }
  return refused;
}
