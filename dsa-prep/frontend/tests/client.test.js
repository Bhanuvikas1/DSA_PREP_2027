import { afterEach, describe, expect, it, vi } from 'vitest';
import { api } from '../src/api/client.js';
import { fetchProgress, putItem } from '../src/api/progress.js';

const answer = (status, body) => vi.stubGlobal('fetch', vi.fn(async () => new Response(body === undefined ? null : JSON.stringify(body), { status })));
afterEach(() => vi.unstubAllGlobals());

describe('the API client', () => {
  it('returns null for an empty answer', async () => {
    answer(204);
    expect(await api.put('study-days/1', { done: true })).toBeNull();
  });

  it('passes on the message of the server', async () => {
    answer(409, { detail: 'Another program is still running.' });
    await expect(api.post('code-runs', {})).rejects.toMatchObject({ status: 409, message: 'Another program is still running.' });
  });

  it('has status 0 when nothing answers', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError(); }));
    await expect(api.get('progress')).rejects.toMatchObject({ status: 0 });
  });

  it('saves an item under its address', async () => {
    answer(204);
    await putItem('tasks', 3, { done: [] });
    expect(fetch).toHaveBeenCalledWith('/api/v1/study-days/3/tasks', expect.objectContaining({ method: 'PUT' }));
  });

  it('gives the saved items their short names', async () => {
    answer(200, { studyPlan: { startDate: '2027-01-01', order: null }, submissionSummaries: { 1: { total: 1 } }, studyDays: { 1: {} }, codeDrafts: {} });
    expect(await fetchProgress()).toMatchObject({ startDate: '2027-01-01', submissions: { 1: { total: 1 } }, days: { 1: {} }, code: {} });
  });
});
