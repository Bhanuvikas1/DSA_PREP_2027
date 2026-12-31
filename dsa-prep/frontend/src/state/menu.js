// The menu with what is new on its pages.
import { useAccount } from './account.js';
import { useCommunity } from './community.js';
import { useGroups } from './groups.js';
import { useProgress } from './progress.js';
import { sectionsOf } from '../domain/menu.js';
import { slotOf, todayOf } from '../domain/plan.js';

/** { sections, news }, where news is { address: [count, what] }. */
export function useMenu() {
  const progress = useProgress();
  const account = useAccount();
  const news = {
    groups: [(useGroups() ?? []).reduce((sum, g) => sum + g.unreadCount, 0), 'unread messages'],
    community: [useCommunity().waiting.length, 'problems wait for you'],
  };
  return { news, sections: sectionsOf(`day/${slotOf(progress, todayOf(progress))}`, account) };
}
