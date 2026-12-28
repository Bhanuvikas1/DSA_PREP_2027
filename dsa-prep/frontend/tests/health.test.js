import { describe, expect, it } from 'vitest';
import { checkServer, formatSize, timeAgo } from '../src/domain/health.js';

const GB = 1024 ** 3;
const HOUR = 3_600_000;
const NOW = 100 * HOUR;
const healthy = {
  diskTotal: 50 * GB, diskFree: 35 * GB, memoryTotal: 2 * GB, memoryFree: GB, load: 0.2, processors: 1,
  hasBackups: true, lastBackup: { madeAt: NOW - 5 * HOUR, size: 20_000 },
};
const badOnes = (change) => checkServer({ ...healthy, ...change }, NOW).filter((c) => !c.isGood).map((c) => c.name);

describe('checkServer', () => {
  it('finds nothing wrong with a healthy server', () => {
    expect(checkServer(healthy, NOW).map((c) => c.name)).toEqual(['Storage', 'Memory', 'Processor', 'Backup']);
    expect(badOnes({})).toEqual([]);
  });

  it('names what needs attention', () => {
    expect(badOnes({ diskFree: 5 * GB })).toEqual(['Storage']);
    expect(badOnes({ memoryFree: 0.1 * GB })).toEqual(['Memory']);
    expect(badOnes({ load: 3 })).toEqual(['Processor']);
    expect(badOnes({ lastBackup: null })).toEqual(['Backup']);
    expect(badOnes({ lastBackup: { madeAt: NOW - 30 * HOUR, size: 20_000 } })).toEqual(['Backup']);
  });

  it('leaves out what a Windows computer does not tell', () => {
    const names = checkServer({ ...healthy, memoryTotal: null, memoryFree: null, load: null, hasBackups: false, lastBackup: null }, NOW).map((c) => c.name);
    expect(names).toEqual(['Storage']);
  });
});

it('writes sizes and times in simple words', () => {
  expect([512 * 1024, 1.9 * GB, 48 * GB].map(formatSize)).toEqual(['512 KB', '1.9 GB', '48 GB']);
  expect([0, 1, 47, 72].map((h) => timeAgo(NOW - h * HOUR, NOW))).toEqual(['less than an hour ago', '1 hour ago', '47 hours ago', '3 days ago']);
});
