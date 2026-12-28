// Turns the numbers of the server into checks that a person can understand.

const HOUR = 3_600_000;
const UNITS = ['KB', 'MB', 'GB', 'TB'];

/** Such as 512 KB or 1.9 GB. */
export function formatSize(bytes) {
  let size = bytes / 1024;
  let unit = 0;
  while (size >= 1000 && unit < UNITS.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return `${size < 10 && unit > 0 ? size.toFixed(1) : Math.round(size)} ${UNITS[unit]}`;
}

export function timeAgo(time, now) {
  const hours = Math.floor((now - time) / HOUR);
  if (hours < 1) return 'less than an hour ago';
  const [n, word] = hours < 48 ? [hours, 'hour'] : [Math.floor(hours / 24), 'day'];
  return `${n} ${word}${n === 1 ? '' : 's'} ago`;
}

const percentUsed = (free, total) => Math.round(((total - free) / total) * 100);

function space(name, free, total, limit, advice) {
  const used = percentUsed(free, total);
  return { name, used, isGood: used < limit, text: `${formatSize(total - free)} of ${formatSize(total)} used (${used}%)`, advice };
}

function backup(lastBackup, now) {
  const isGood = Boolean(lastBackup) && now - lastBackup.madeAt < 26 * HOUR; // one is made every 24 hours
  return {
    name: 'Backup', isGood,
    text: lastBackup ? `The newest copy was made ${timeAgo(lastBackup.madeAt, now)} and has ${formatSize(lastBackup.size)}.` : 'No copy was found.',
    advice: 'Read the messages with: docker compose logs --tail 20 backup',
  };
}

/** The checks for the server. What the server can't tell, such as the memory on Windows, is left out. */
export function checkServer(server, now) {
  const { diskFree, diskTotal, memoryFree, memoryTotal, load, processors, hasBackups, lastBackup } = server;
  return [
    space('Storage', diskFree, diskTotal, 85, 'Free some space with: docker image prune -f. If that is not enough, choose a bigger disk.'),
    memoryTotal && space('Memory', memoryFree, memoryTotal, 90, 'If this stays for hours, choose a server with more memory.'),
    load !== null && {
      name: 'Processor', isGood: load < processors * 1.5,
      text: `On average ${load.toFixed(2)} busy in the last 5 minutes, out of ${processors}.`,
      advice: 'More work is waiting than the server can do. If this stays for hours, choose a server with more CPUs.',
    },
    hasBackups && backup(lastBackup, now),
  ].filter(Boolean);
}
