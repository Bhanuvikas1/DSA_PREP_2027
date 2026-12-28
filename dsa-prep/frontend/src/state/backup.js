// Saves all progress to a file, and loads such a file again.
import { fetchAbout, putAbout } from '../api/site.js';
import { KINDS, fetchSubmissions, postSubmission, putItem, putPlan } from '../api/progress.js';
import { planPart } from '../domain/schedule.js';
import { currentAccount } from './account.js';
import { latestProgress, load } from './progress.js';

const AT_ONCE = 6;

export async function download() {
  const submissions = await fetchSubmissions();
  const about = currentAccount().ownsSite ? await fetchAbout() : undefined;
  const progress = latestProgress();
  const data = { app: 'dsa-prep', version: 1, ...planPart(progress), ...Object.fromEntries(KINDS.map((k) => [k, progress[k]])), submissions, about };
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
  link.download = `dsa-prep-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

/** Returns the saved items of a file as functions that store them, or throws an error with a message for the user. */
export async function readFile(file) {
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch {
    throw new Error('This file can\'t be read. Choose a file that you downloaded here.');
  }
  if (data?.app !== 'dsa-prep' || data.version !== 1) throw new Error('This is not a progress file of this site.');
  return [
    () => putPlan(planPart(data)),
    ...KINDS.flatMap((kind) => Object.entries(data[kind] ?? {}).map(([id, value]) => () => putItem(kind, id, value))),
    ...(data.submissions ?? []).map(({ id, ...submission }) => () => postSubmission(submission)), // it gets a new id
    ...(data.about && currentAccount().ownsSite ? [() => putAbout(data.about)] : []),
  ];
}

/** Saves the items on top of what is there. Returns how many the server refused, such as contests that were already taken. */
export async function restore(items) {
  const waiting = [...items];
  let refused = 0;
  const work = async () => {
    for (let item = waiting.shift(); item; item = waiting.shift()) {
      try {
        await item();
      } catch (error) {
        if ([0, 401].includes(error.status) || error.status >= 500) throw new Error('The site stopped answering. Load the file again to finish.', { cause: error });
        refused += 1;
      }
    }
  };
  try {
    await Promise.all(Array.from({ length: AT_ONCE }, work));
  } finally {
    await load();
  }
  return refused;
}
