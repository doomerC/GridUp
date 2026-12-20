export const VIDEO_CATEGORIES = [
  'Energy Saving',
  'Smart Homes',
  'Solar Energy',
  'Daily Habits',
  'University Challenges',
  'Green Technology',
];

/**
 * All four clips are the real, provided GridUp vlog files (now served from
 * /public/videos). Thumbnails are frames extracted from those same files so
 * the posters always match the footage.
 */
export const videos = [
  {
    id: 'v_standby',
    title: 'I hunted my home’s vampire devices',
    creatorId: 'u_leo',
    src: '/videos/standby-audit.mp4',
    poster: '/thumbs/standby-audit.jpg',
    altPoster: '/thumbs/standby-audit-alt.jpg',
    duration: '0:10',
    category: 'Energy Saving',
    categories: ['Energy Saving', 'Daily Habits'],
    caption:
      'I walked around with a power meter and found 7 things still drawing electricity while switched “off”. The TV, the console, the speakers… all of them on one strip. Night two: everything is off at the wall.',
    challengeId: 'standby-detective',
    tags: ['#StandbyDetective', '#VampirePower', '#EnergySaving'],
    stats: { likes: 342, comments: 28, shares: 41, views: '12.4K' },
    createdAt: '2026-12-02T18:20:00',
    featured: true,
  },
  {
    id: 'v_campus',
    title: 'Our campus turned saving power into a game',
    creatorId: 'u_sofia',
    src: '/videos/campus-battle.mp4',
    poster: '/thumbs/campus-battle.jpg',
    altPoster: '/thumbs/campus-battle-alt.jpg',
    duration: '0:10',
    category: 'University Challenges',
    categories: ['University Challenges', 'Energy Saving'],
    caption:
      'Three faculties, one week, one leaderboard. We set up a stand at the energy fair, handed out stickers for the appliances people forget, and the Engineering team is currently winning. Badly for the rest of us.',
    challengeId: 'university-energy-battle',
    tags: ['#UniversityEnergyBattle', '#CampusEnergyHero', '#GridUpCampus'],
    stats: { likes: 1208, comments: 96, shares: 214, views: '48.2K' },
    createdAt: '2026-12-01T13:05:00',
    featured: true,
  },
  {
    id: 'v_habit',
    title: 'The 8-second habit that stuck',
    creatorId: 'u_maya',
    src: '/videos/daily-habit.mp4',
    poster: '/thumbs/daily-habit.jpg',
    altPoster: '/thumbs/daily-habit-alt.jpg',
    duration: '0:10',
    category: 'Daily Habits',
    categories: ['Daily Habits', 'Smart Homes'],
    caption:
      'My kitchen has one rule now: kettle on, mug ready, switch off straight after. It takes eight seconds and it is the only habit I have kept for a whole semester. Day 7 of my habit challenge, done.',
    challengeId: 'seven-day-smart-habit',
    tags: ['#7DaySmartHabit', '#DailyHabits', '#MakeItStick'],
    stats: { likes: 864, comments: 54, shares: 77, views: '31.8K' },
    createdAt: '2026-11-30T09:40:00',
    featured: true,
  },
  {
    id: 'v_tour',
    title: 'A 10-second tour of GridUp',
    creatorId: 'u_gridup',
    src: '/videos/gridup-tour.mp4',
    poster: '/thumbs/gridup-tour.jpg',
    altPoster: '/thumbs/gridup-tour-alt.jpg',
    duration: '0:10',
    category: 'Green Technology',
    categories: ['Green Technology', 'Smart Homes'],
    caption:
      'Get your daily mission → share what you learned → earn points and rewards. That is the whole loop. The dashboard is there when you want the numbers, not before you have done anything interesting.',
    challengeId: null,
    tags: ['#GridUp', '#SmartGrid', '#EnergyCommunity'],
    stats: { likes: 2310, comments: 141, shares: 402, views: '96.1K' },
    createdAt: '2026-11-28T16:00:00',
    featured: true,
  },
];

export const videosById = Object.fromEntries(videos.map((v) => [v.id, v]));

export const videoCategoryBlurb = {
  'Energy Saving': 'Practical wins you can do in one evening.',
  'Smart Homes': 'Eco modes, plugs and automation without the hype.',
  'Solar Energy': 'What panels really do, and when.',
  'Daily Habits': 'The unglamorous stuff that adds up.',
  'University Challenges': 'Campus teams, leaderboards and a bit of chaos.',
  'Green Technology': 'How meters, grids and tools actually work.',
};
