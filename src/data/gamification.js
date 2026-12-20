import { usersById } from './users';

export const LEVELS = [
  { name: 'Beginner', min: 0, next: 250 },
  { name: 'Energy Explorer', min: 250, next: 600 },
  { name: 'Smart Citizen', min: 600, next: 1100 },
  { name: 'Green Champion', min: 1100, next: 1800 },
  { name: 'Grid Master', min: 1800, next: null },
];

export function levelInfo(points) {
  let index = 0;
  for (let i = 0; i < LEVELS.length; i += 1) {
    if (points >= LEVELS[i].min) index = i;
  }
  const level = LEVELS[index];
  const next = LEVELS[index + 1] || null;
  const spanStart = level.min;
  const spanEnd = next ? next.min : level.min;
  const progress = next ? Math.min(1, (points - spanStart) / (spanEnd - spanStart)) : 1;
  return {
    index,
    name: level.name,
    next: next ? next.name : null,
    nextAt: next ? next.min : null,
    toNext: next ? Math.max(0, next.min - points) : 0,
    progress,
  };
}

export const badges = [
  {
    id: 'first-challenge',
    name: 'First Challenge',
    description: 'Completed your very first GridUp challenge.',
    icon: 'Zap',
    tone: '#164B40',
    tint: '#E7F2E8',
  },
  {
    id: 'seven-day-habit',
    name: 'Seven-Day Habit',
    description: 'Kept one smart energy habit for seven days.',
    icon: 'CalendarCheck',
    tone: '#7A5B12',
    tint: '#FAF2DA',
  },
  {
    id: 'renewable-explorer',
    name: 'Renewable Energy Explorer',
    description: 'Finished a renewable energy challenge.',
    icon: 'Sun',
    tone: '#8A5A0B',
    tint: '#FDF3DD',
  },
  {
    id: 'community-helper',
    name: 'Community Helper',
    description: 'Helped someone else learn an energy habit.',
    icon: 'HeartHandshake',
    tone: '#6A3E6E',
    tint: '#F4EAF5',
  },
  {
    id: 'university-champion',
    name: 'University Champion',
    description: 'Completed the University Energy Battle.',
    icon: 'Trophy',
    tone: '#1F5A78',
    tint: '#E6F0F5',
  },
];

const RENEWABLE_IDS = ['follow-the-sun', 'solar-energy-explainer', 'renewable-energy-research'];

export function badgeStatus(badgeId, completedIds, extra = {}) {
  const set = new Set(completedIds);
  switch (badgeId) {
    case 'first-challenge':
      return set.size >= 1;
    case 'seven-day-habit':
      return set.has('seven-day-smart-habit');
    case 'renewable-explorer':
      return RENEWABLE_IDS.some((id) => set.has(id));
    case 'community-helper':
      return set.has('teach-someone') || set.has('one-community-one-mission') || extra.helped || false;
    case 'university-champion':
      return set.has('university-energy-battle');
    default:
      return false;
  }
}

export const rewards = [
  {
    id: 'r_certificate',
    title: 'Smart Citizen certificate',
    kind: 'real',
    cost: 0,
    icon: 'Award',
    description:
      'Generated in-app at 600 points. Shows your level, completed challenges and badge count. Yours to keep and share.',
    note: 'Actually available inside GridUp today.',
  },
  {
    id: 'r_spotlight',
    title: 'Community spotlight',
    kind: 'real',
    cost: 0,
    icon: 'Megaphone',
    description:
      'Your challenge vlog gets a featured slot on the Home feed for a day when the community team picks it.',
    note: 'Actually available — picked manually, not guaranteed.',
  },
  {
    id: 'r_badge',
    title: 'Exclusive profile badges',
    kind: 'real',
    cost: 0,
    icon: 'BadgeCheck',
    description:
      'Badges are earned, never bought: First Challenge, Seven-Day Habit, Renewable Energy Explorer, Community Helper, University Champion.',
    note: 'Unlocked by completing challenges.',
  },
  {
    id: 'r_voucher_led',
    title: '10% off an LED starter kit',
    kind: 'demo',
    cost: 400,
    icon: 'Lightbulb',
    description:
      'Example partner reward from a fictional lighting brand. Requires 400 points and a live partner code.',
    note: 'Demo reward — no partner is live yet, so no code can be issued.',
  },
  {
    id: 'r_voucher_cafe',
    title: 'Free coffee at the campus café',
    kind: 'demo',
    cost: 250,
    icon: 'Coffee',
    description:
      'Example local reward shown to demonstrate how partner vouchers would work on campus.',
    note: 'Demo reward — illustrative only.',
  },
  {
    id: 'r_voucher_strip',
    title: 'Discounted smart power strip',
    kind: 'demo',
    cost: 600,
    icon: 'PlugZap',
    description:
      'Example discount on a switched power strip from a fictional electronics partner.',
    note: 'Demo reward — not redeemable.',
  },
];

export const pointsRules = [
  { label: 'Complete a challenge', value: '50 – 250 pts', note: 'Once per challenge, per account.' },
  { label: 'Share a challenge vlog', value: '+25 pts', note: 'Maximum twice per day, and only when the post includes a real challenge.' },
  { label: 'Help another member', value: '+15 pts', note: 'Awarded when your comment receives a “helpful” mark.' },
  { label: 'University competition', value: 'Up to 250 pts', note: 'Team missions are verified by the organiser.' },
];

const extraPeople = {
  u_ines: { name: 'Inès Bouazizi', username: 'ines.b', initials: 'IB', color: '#2B6153', accent: '#DDF0BC', university: 'Université de Tunis El Manar' },
  u_tomas: { name: 'Tomás Ferreira', username: 'tomas.f', initials: 'TF', color: '#1E4F44', accent: '#B6DF80', university: 'Université de Tunis El Manar' },
  u_lina: { name: 'Lina Haddad', username: 'lina.h', initials: 'LH', color: '#3B6E5F', accent: '#E5F3CB', university: 'Université de Tunis El Manar' },
  u_sami: { name: 'Sami Ben Ali', username: 'sami.ba', initials: 'SB', color: '#245C4E', accent: '#D2EDAE', university: 'Université de Tunis El Manar' },
  u_emma: { name: 'Emma Lindqvist', username: 'emma.l', initials: 'EL', color: '#36705F', accent: '#E7F4D2', university: 'TU Delft' },
  u_kai: { name: 'Kai Nakamura', username: 'kai.n', initials: 'KN', color: '#1B5146', accent: '#CDEAA0', university: 'ETH Zürich' },
  u_zara: { name: 'Zara Ahmed', username: 'zara.a', initials: 'ZA', color: '#2F6656', accent: '#E3F2C8', university: 'IIT Madras' },
  u_diego: { name: 'Diego Morales', username: 'diego.m', initials: 'DM', color: '#1D5447', accent: '#C9E79C', university: 'Universidad de Sevilla' },
  u_swiss: { name: 'Elena Rossi', username: 'elena.rossi', initials: 'ER', color: '#2C6152', accent: '#DAEFB8', university: 'Université de Tunis El Manar' },
};

function entry(id, points, delta = 0) {
  const u = usersById[id] || extraPeople[id];
  return { ...u, id, points, delta, isYou: id === 'u_you' };
}

export const leaderboards = {
  Friends: [
    entry('u_you', 1240, 2),
    entry('u_leo', 3620, 1),
    entry('u_emma', 2140, 3),
    entry('u_omar', 1750, -1),
    entry('u_kai', 2980, 1),
    entry('u_lina', 980, 0),
    entry('u_ines', 1420, 2),
    entry('u_zara', 1560, -2),
  ],
  University: [
    entry('u_sofia', 5390, 0),
    entry('u_priya', 4470, 1),
    entry('u_swiss', 3120, 0),
    entry('u_you', 1240, 4),
    entry('u_ines', 1420, -1),
    entry('u_tomas', 2210, 2),
    entry('u_sami', 1640, -2),
    entry('u_lina', 980, 1),
  ].filter((e) => e.name),
  Weekly: [
    entry('u_sofia', 780, 2),
    entry('u_priya', 660, 1),
    entry('u_noah', 540, 5),
    entry('u_you', 410, 3),
    entry('u_maya', 380, -2),
    entry('u_leo', 340, 0),
    entry('u_diego', 310, 1),
    entry('u_zara', 280, -3),
  ],
  Monthly: [
    entry('u_maya', 2410, 1),
    entry('u_sofia', 2180, 2),
    entry('u_priya', 1970, -1),
    entry('u_leo', 1740, 0),
    entry('u_noah', 1580, 3),
    entry('u_you', 1240, 2),
    entry('u_amina', 1190, -2),
    entry('u_omar', 860, 0),
  ],
  Global: [
    entry('u_sofia', 5390, 0),
    entry('u_priya', 4470, 1),
    entry('u_maya', 4110, -1),
    entry('u_leo', 3620, 2),
    entry('u_amina', 3260, 0),
    entry('u_noah', 2980, 4),
    entry('u_omar', 1750, 1),
    entry('u_you', 1240, 7),
    entry('u_emma', 2140, -2),
    entry('u_kai', 2980, 0),
  ],
};

export const notificationsSeed = [
  {
    id: 'n1',
    type: 'like',
    userId: 'u_leo',
    text: 'and 12 others liked your comment on the standby audit.',
    time: '2h',
    read: false,
  },
  {
    id: 'n2',
    type: 'challenge',
    userId: 'u_sofia',
    text: 'started a new community challenge: University Energy Battle.',
    time: '4h',
    read: false,
  },
  {
    id: 'n3',
    type: 'comment',
    userId: 'u_maya',
    text: 'commented on your post: “The adapter trick actually works!”',
    time: '6h',
    read: false,
  },
  {
    id: 'n4',
    type: 'follow',
    userId: 'u_noah',
    text: 'started following you.',
    time: '8h',
    read: true,
  },
  {
    id: 'n5',
    type: 'reward',
    userId: null,
    text: 'You unlocked the Renewable Energy Explorer badge. +1 badge',
    time: '1d',
    read: true,
  },
  {
    id: 'n6',
    type: 'deadline',
    userId: null,
    text: '7-Day Smart Habit check-in closes at 21:00 today. Do not lose the streak.',
    time: '1d',
    read: true,
  },
  {
    id: 'n7',
    type: 'achievement',
    userId: null,
    text: 'You reached Green Champion. 1,100 points earned across 9 challenges.',
    time: '3d',
    read: true,
  },
];
