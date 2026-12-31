// The pages of the menu. No React in here.

/** The menu as { title, icon, pages }, where a page is [address, name, icon, what it is for]. One page opens without a list. */
export const sectionsOf = (today, { loginRequired, ownsSite }) => [
  { title: 'Home', icon: 'home', pages: [['', 'Home', 'home', 'How far you are, and what comes next']] },
  {
    title: 'Learn', icon: 'article', pages: [
      [today, 'Today', 'today', 'The lesson of today'], ['start', 'Start here', 'start', 'The basics, from zero'],
      ['days', 'All days', 'days', 'Your whole plan'], ['patterns', 'Patterns', 'patterns', 'Your progress in each'], ['design', 'System design', 'design', 'How large systems work'],
    ],
  },
  {
    title: 'Practise', icon: 'contests', pages: [
      ['contests', 'Contests', 'contests', 'Three problems, 70 minutes'], ['interview', 'Interview practice', 'interview', 'Mixed questions before an interview'],
      ['drill', 'Guess the pattern', 'drill', 'A five-minute game'],
      ['revision', 'Revision', 'revision', 'Problems to solve again'], ['solved', 'Solved problems', 'solved', 'Your code and your ideas'],
      ['community', 'Community problems', 'community', 'Written by other users'],
    ],
  },
  ...(loginRequired ? [{ title: 'Friends', icon: 'groups', pages: [['groups', 'Study groups', 'groups', 'Chat and solve with friends']] }] : []),
  {
    title: 'You', icon: 'account', pages: [
      ['plan', 'Settings', 'settings', 'Your dates, time and topics'],
      ...(loginRequired ? [['profile', 'My profile', 'profile', 'Share your progress']] : []),
      ['account', loginRequired ? 'Account' : 'Backup', 'account', 'Your data'],
      ...(ownsSite ? [['messages', 'Messages', 'messages', 'From your users'], ['statistics', 'Statistics', 'statistics', 'Users and server']] : []),
    ],
  },
  {
    title: 'Help', icon: 'drill', pages: [
      ['guide', 'Site guide', 'article', 'Every feature, with pictures'], ['feedback', 'Feedback', 'feedback', 'Tell us what you think'], ['about', 'About me', 'about', 'Who made this site'],
    ],
  },
];
