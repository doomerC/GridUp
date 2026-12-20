export const posts = [
  {
    id: 'p_you_habit',
    authorId: 'u_you',
    kind: 'photo',
    image: '/images/smart-home.jpg',
    caption:
      'Day 3 of my 7-day habit: lamp off when I leave the room, not when I remember. I forgot twice already and the world did not end. The cue is my door handle.',
    challengeId: 'seven-day-smart-habit',
    tags: ['#7DaySmartHabit', '#DailyHabits'],
    stats: { likes: 86, comments: 2, shares: 4 },
    createdAt: '2026-12-03T08:15:00',
    location: 'Tunis, Tunisia',
  },
  {
    id: 'p_you_teach',
    authorId: 'u_you',
    kind: 'tip',
    tipTitle: 'I explained standby power to my flatmate',
    tipBody:
      'She thought “off” meant off. I showed her the little red light on the console and we put it on the switched strip together. She moved her charger too. Teach Someone, done — and it took less than ten minutes.',
    caption:
      'Teaching someone is the fastest way to find out what you actually understand. Also the fastest way to get your flatmate to stop leaving the console on.',
    challengeId: 'teach-someone',
    tags: ['#TeachSomeone', '#CommunityHelper'],
    stats: { likes: 132, comments: 1, shares: 11 },
    createdAt: '2026-12-01T19:20:00',
    location: 'Tunis, Tunisia',
  },

  {
    id: 'p_standby',
    authorId: 'u_leo',
    kind: 'video',
    videoId: 'v_standby',
    caption:
      'Seven devices were still drawing power while “off”. I put the whole entertainment corner on one switched strip and now night mode is one click. Challenge proof for Standby Detective ✅',
    challengeId: 'standby-detective',
    tags: ['#StandbyDetective', '#VampirePower'],
    stats: { likes: 342, comments: 28, shares: 41 },
    createdAt: '2026-12-02T18:24:00',
    location: 'Lisbon, Portugal',
  },
  {
    id: 'p_solar',
    authorId: 'u_noah',
    kind: 'photo',
    image: '/images/solar-rooftop.jpg',
    caption:
      'Rooftop array was already generating before my 9am lecture. The interesting part is not the peak — it is how much of the morning and late afternoon still counts. I moved my laptop charging window to 11:00 and it fits my day better than I expected.',
    challengeId: 'follow-the-sun',
    tags: ['#FollowTheSun', '#SolarEnergy', '#CampusSolar'],
    stats: { likes: 864, comments: 47, shares: 92 },
    createdAt: '2026-12-02T11:10:00',
    location: 'Zürich, Switzerland',
  },
  {
    id: 'p_campus',
    authorId: 'u_sofia',
    kind: 'video',
    videoId: 'v_campus',
    caption:
      'Week one of the University Energy Battle: 3 faculties, 412 missions, one very competitive engineering department. We set the rule that only completed missions count — no unverifiable savings claims allowed on the board.',
    challengeId: 'university-energy-battle',
    tags: ['#UniversityEnergyBattle', '#CampusEnergyHero'],
    stats: { likes: 1208, comments: 96, shares: 214 },
    createdAt: '2026-12-01T13:12:00',
    location: 'Seville, Spain',
  },
  {
    id: 'p_smarthome',
    authorId: 'u_amina',
    kind: 'photo',
    image: '/images/smart-home.jpg',
    caption:
      'Small win: my “smart” lamp was on a schedule that kept it on until midnight even when nobody was in the room. Deleted the schedule, added a motion trigger for the hallway instead. The house feels smarter and I did not buy anything.',
    challengeId: 'smart-appliance-check',
    tags: ['#SmartHome', '#EcoMode', '#AutomateLess'],
    stats: { likes: 512, comments: 33, shares: 58 },
    createdAt: '2026-12-01T20:05:00',
    location: 'Nairobi, Kenya',
  },
  {
    id: 'p_tip_peak',
    authorId: 'u_priya',
    kind: 'tip',
    tipTitle: 'Peak demand, explained without the graph',
    tipBody:
      'Electricity is made the instant you use it. At 7pm, millions of kettles, ovens and TVs switch on together — the grid must call on the fastest, usually most expensive plants to cover that spike. Shifting one flexible load (laundry, charging) outside that window is real demand response, even without a smart meter.',
    caption:
      'The grid is a team sport. If everyone runs the tumble dryer at once, we all pay for the backup. Move one thing and you have already participated.',
    challengeId: 'peak-hour-challenge',
    tags: ['#DemandResponse', '#SmartGrid'],
    stats: { likes: 690, comments: 41, shares: 133 },
    createdAt: '2026-12-01T08:30:00',
    location: 'Chennai, India',
  },
  {
    id: 'p_habit',
    authorId: 'u_maya',
    kind: 'video',
    videoId: 'v_habit',
    caption:
      'Day 7 of 7. The habit: kettle on, mug ready, switch off straight after. Eight seconds. The first three days I forgot twice, and that was fine — I just did it at the next cue. Keeping this one.',
    challengeId: 'seven-day-smart-habit',
    tags: ['#7DaySmartHabit', '#DailyHabits'],
    stats: { likes: 864, comments: 54, shares: 77 },
    createdAt: '2026-11-30T09:45:00',
    location: 'Delft, Netherlands',
  },
  {
    id: 'p_fridge',
    authorId: 'u_omar',
    kind: 'photo',
    image: '/images/fridge.jpg',
    caption:
      'Refrigerator Awareness done. Mine was set colder than the manual recommends and pushed right against the wall. Moved it out a few centimetres, cleaned the seal, set it back inside the recommended range. Food is fine, the compressor sounds less frantic.',
    challengeId: 'refrigerator-awareness',
    tags: ['#RefrigeratorAwareness', '#KitchenEnergy'],
    stats: { likes: 298, comments: 19, shares: 26 },
    createdAt: '2026-11-30T19:15:00',
    location: 'Istanbul, Türkiye',
  },
  {
    id: 'p_wind',
    authorId: 'u_priya',
    kind: 'photo',
    image: '/images/wind.jpg',
    caption:
      'Renewable Energy Research: 24% of the electricity in our state came from wind and solar last year, and the share is higher at night for wind. I had assumed solar was doing all the work. The data disagreed with me, which is the point of the challenge.',
    challengeId: 'renewable-energy-research',
    tags: ['#RenewableEnergy', '#WindPower', '#EnergyLiteracy'],
    stats: { likes: 421, comments: 22, shares: 61 },
    createdAt: '2026-11-29T17:40:00',
    location: 'Chennai, India',
  },
  {
    id: 'p_meter',
    authorId: 'u_priya',
    kind: 'photo',
    image: '/images/smart-meter.jpg',
    caption:
      'Smart Grid Explorer: read my supplier’s own explainer instead of a blog for once. 30-minute interval data is what enables time-of-use tariffs. It also means a fairly detailed record of when someone is home. Both things are true.',
    challengeId: 'smart-grid-explorer',
    tags: ['#SmartMeter', '#SmartGridExplorer', '#PrivacyMatters'],
    stats: { likes: 356, comments: 31, shares: 48 },
    createdAt: '2026-11-29T10:05:00',
    location: 'Chennai, India',
  },
  {
    id: 'p_campus_photo',
    authorId: 'u_sofia',
    kind: 'photo',
    image: '/images/campus-team.jpg',
    caption:
      'Planning night for the battle. The whiteboard is mostly arguing about whether a fridge counts as a team mission (it does, if everyone does it in their own kitchen). Twelve teams signed up before we finished the poster.',
    challengeId: 'university-energy-battle',
    tags: ['#CampusEnergy', '#StudentLife'],
    stats: { likes: 734, comments: 68, shares: 84 },
    createdAt: '2026-11-28T21:00:00',
    location: 'Seville, Spain',
  },
  {
    id: 'p_tour',
    authorId: 'u_gridup',
    kind: 'video',
    videoId: 'v_tour',
    caption:
      'The whole loop in ten seconds: get a mission, do it, share what you learned, earn points. Dashboard optional. Curiosity required.',
    challengeId: null,
    tags: ['#GridUp', '#MakeSmartEnergyADailyHabit'],
    stats: { likes: 2310, comments: 141, shares: 402 },
    createdAt: '2026-11-28T16:10:00',
    location: 'Every campus',
  },
  {
    id: 'p_tip_standby',
    authorId: 'u_gridup',
    kind: 'tip',
    tipTitle: 'The 2-minute standby audit',
    tipBody:
      'After dark, walk through your home and count the little lights: standby LEDs on the TV, console, microwave clock, speaker, router. Group the ones you rarely use onto one switched strip. Never switch off medical devices, alarms, routers you need, or anything whose manual says to keep powered.',
    caption:
      'Start with the little lights. They are the easiest thing to notice, and the easiest thing to fix.',
    challengeId: 'standby-detective',
    tags: ['#StandbyDetective', '#EnergyTip'],
    stats: { likes: 954, comments: 52, shares: 187 },
    createdAt: '2026-11-27T09:00:00',
    location: 'Every campus',
  },
];

export const seedComments = {
  p_you_habit: [
    { id: 'cy1', userId: 'u_maya', text: 'The door handle cue is clever. Mine is my keys — same idea.', createdAt: '2026-12-03T09:02:00', likes: 7 },
    { id: 'cy2', userId: 'u_omar', text: 'Day 3 is exactly where it gets boring. Keep going, it sticks around day five.', createdAt: '2026-12-03T10:12:00', likes: 4 },
  ],
  p_you_teach: [
    { id: 'cy3', userId: 'u_priya', text: 'This is the whole Teach Someone challenge in one post. The little red light is such a good hook.', createdAt: '2026-12-01T20:01:00', likes: 9 },
  ],
  p_standby: [
    { id: 'c1', userId: 'u_maya', text: 'The power strip trick genuinely works. Mine also had a laptop charger I never unplugged.', createdAt: '2026-12-02T19:02:00', likes: 24 },
    { id: 'c2', userId: 'u_you', text: 'Doing this tonight. Is the router okay on the strip or should I leave it?', createdAt: '2026-12-02T19:40:00', likes: 3 },
    { id: 'c3', userId: 'u_leo', text: 'Leave the router on — you need it overnight. The entertainment group is the safe one to cut.', createdAt: '2026-12-02T20:05:00', likes: 18 },
  ],
  p_solar: [
    { id: 'c4', userId: 'u_amina', text: 'The 11:00 slot is such an obvious idea and I have never once thought about it.', createdAt: '2026-12-02T12:20:00', likes: 31 },
  ],
  p_campus: [
    { id: 'c5', userId: 'u_noah', text: 'ETH wants in. Send the scoring rules?', createdAt: '2026-12-01T14:00:00', likes: 44 },
    { id: 'c6', userId: 'u_sofia', text: 'Only completed missions count, no savings claims. I will post the sheet tonight.', createdAt: '2026-12-01T14:20:00', likes: 36 },
  ],
  p_tip_peak: [
    { id: 'c7', userId: 'u_omar', text: 'Moving laundry to 10pm changed nothing about my life except my electricity use pattern.', createdAt: '2026-12-01T10:10:00', likes: 27 },
  ],
  p_habit: [
    { id: 'c8', userId: 'u_you', text: 'Day 4 for me. Forgetting is normal apparently, that helped.', createdAt: '2026-11-30T11:00:00', likes: 12 },
  ],
  p_tour: [
    { id: 'c9', userId: 'u_leo', text: 'Cleanest onboarding I have seen for a challenge app.', createdAt: '2026-11-28T17:30:00', likes: 63 },
  ],
};

export const stories = [
  { id: 's1', userId: 'u_leo', videoId: 'v_standby', label: 'Vampire audit', caption: '7 devices, one power strip. Challenge done.', image: '/thumbs/standby-audit.jpg' },
  { id: 's2', userId: 'u_maya', videoId: 'v_habit', label: 'Day 7 / 7', caption: 'Eight seconds, seven days, one habit.', image: '/thumbs/daily-habit.jpg' },
  { id: 's3', userId: 'u_sofia', videoId: 'v_campus', label: 'Campus battle', caption: 'The fair was chaos. Good chaos.', image: '/thumbs/campus-battle.jpg' },
  { id: 's4', userId: 'u_noah', image: '/images/solar-rooftop.jpg', label: 'Solar noon', caption: 'Production curve looking healthy today.', challengeId: 'follow-the-sun' },
  { id: 's5', userId: 'u_amina', videoId: 'v_tour', label: 'Smart plug', caption: 'Deleted a schedule, added a motion sensor.', image: '/thumbs/gridup-tour.jpg' },
  { id: 's6', userId: 'u_priya', image: '/images/smart-meter.jpg', label: 'Grid notes', caption: 'Interval data: useful and slightly unnerving.', challengeId: 'smart-grid-explorer' },
  { id: 's7', userId: 'u_you', image: '/images/fridge.jpg', label: 'Fridge check', caption: 'Mine was 2°C colder than the manual says.', challengeId: 'refrigerator-awareness', own: true },
];

export const trendingTopics = [
  { tag: '#UniversityEnergyBattle', posts: '2.4K' },
  { tag: '#StandbyDetective', posts: '1.8K' },
  { tag: '#7DaySmartHabit', posts: '1.2K' },
  { tag: '#FollowTheSun', posts: '986' },
  { tag: '#DemandResponse', posts: '742' },
];
