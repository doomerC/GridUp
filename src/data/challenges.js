export const CHALLENGE_CATEGORIES = [
  'Energy Efficiency',
  'Smart Grid & Demand Response',
  'Renewable Energy',
  'Community',
];

export const DIFFICULTIES = ['Easy', 'Medium', 'Advanced'];

export const challenges = [
  {
    id: 'standby-detective',
    number: '01',
    title: 'Standby Detective',
    category: 'Energy Efficiency',
    difficulty: 'Easy',
    points: 60,
    minutes: '15 min',
    icon: 'Search',
    summary: 'Find the devices in your home that keep using electricity while they are “off”.',
    objective:
      'Learn to identify standby loads and decide which devices can safely be switched off at the wall — and which should stay connected.',
    why:
      'Many appliances do not fully stop drawing power when you press the off button: they wait for a remote, keep a clock running or maintain a network connection. Individually this is small; across a whole home it becomes a constant background load you never asked for. Knowing which ones can be unplugged safely lets you make a decision instead of guessing.',
    steps: [
      'Walk through your home after dark and list every device with a light, clock or display that stays on when the device is idle.',
      'Group them: entertainment (TV, console, speakers), kitchen (microwave clock, coffee machine), computer desk, chargers.',
      'Check where they get power from. A power strip with a switch makes the whole group easy to isolate.',
      'Pick two or three you never use without a remote and switch them off at the strip for a week.',
      'Note anything that misbehaves when cut off (lost clock, missed recordings, smart device that needs to stay online).',
    ],
    criteria: [
      'List at least five standby devices you found.',
      'Choose at least two to switch off at the wall or strip.',
      'Explain in one sentence why each choice is safe.',
    ],
    proof: 'either',
    fact:
      'A device in standby can draw a small but continuous amount of power. The exact amount varies hugely by device and age, so the only reliable answer for your home is to check the device or its manual rather than trusting a general number.',
    concept:
      'Standby power is part of “baseline load” — the electricity a building uses even when nobody is actively doing anything.',
    safety:
      'Never unplug medical equipment, smoke or CO alarms, security systems, routers you depend on, or anything that needs a continuous supply. When in doubt, leave it connected.',
    tags: ['No smart meter needed', 'Apartment friendly'],
    poster: '/thumbs/standby-audit.jpg',
    videoId: 'v_standby',
  },
  {
    id: 'lighting-check',
    number: '02',
    title: 'Lighting Check',
    category: 'Energy Efficiency',
    difficulty: 'Easy',
    points: 50,
    minutes: '10 min',
    icon: 'Lightbulb',
    summary: 'Find the places where daylight could replace artificial light you are already paying for.',
    objective:
      'Map your rooms by daylight and identify two lights that could stay off during the day.',
    why:
      'Lighting is one of the easiest loads to reduce because the alternative — daylight — is free and often better for concentration. The trick is not “use fewer lights”, it is noticing the overlap between a lamp that is on and a window that is already doing the job.',
    steps: [
      'At midday, walk through each room with the lights off and note which areas are genuinely bright enough to work in.',
      'Turn the lights back on and check which ones are unnecessary in daylight — often desk lamps and hallway lights.',
      'Reposition one desk or reading chair closer to the window if you can.',
      'Move any lamp that blocks natural light or sits in front of a window.',
      'Set a rule for one lamp: it stays off until sunset.',
    ],
    criteria: [
      'Identify two lights that can stay off during daylight.',
      'Make one physical change to use daylight better.',
      'Describe the change in a photo or short note.',
    ],
    proof: 'photo',
    fact:
      'A lumen is a measure of visible light, and modern LED bulbs produce far more light per watt than older incandescent bulbs. If you are replacing bulbs anyway, comparing lumens and wattage on the box is more useful than comparing “equivalent watt” marketing.',
    concept:
      'Daylighting reduces demand on the grid during daytime hours, when commercial and office loads peak in many cities.',
    safety:
      'Do not remove lamps from stairwells, bathrooms or any area where safety or visibility matters. Never block an emergency light.',
    tags: ['No smart meter needed', 'Zero cost'],
    poster: '/images/smart-home.jpg',
  },
  {
    id: 'smart-appliance-check',
    number: '03',
    title: 'Smart Appliance Check',
    category: 'Energy Efficiency',
    difficulty: 'Medium',
    points: 100,
    minutes: '20 min',
    icon: 'WashingMachine',
    summary: 'Learn what eco mode actually changes, and use it on one appliance for a week.',
    objective:
      'Understand one eco or energy-saving programme on an appliance you already own and adopt it where it suits your routine.',
    why:
      'Eco programmes often trade a little time or a little heat for noticeably less energy. They are not magic and they are not always better for every load, but most people never try them. Reading the manual once turns a mysterious button into a real option.',
    steps: [
      'Pick one appliance with an eco option: washing machine, dishwasher, dryer, air conditioner or oven.',
      'Find the eco programme in the manual or the manufacturer’s site and note what it changes (temperature, duration, water, fan speed).',
      'Run one normal cycle and one eco cycle with a comparable load and observe the difference in time and result quality.',
      'Decide when eco mode is a good fit — for example lightly soiled laundry, or cooling before the hottest part of the day.',
      'Use eco mode for that situation for seven days.',
    ],
    criteria: [
      'Name the appliance and the eco programme you tested.',
      'Explain what the programme changes compared with the normal cycle.',
      'Report how the result compared — honestly, including if it was worse.',
    ],
    proof: 'either',
    fact:
      'Eco programmes are defined by test standards in many regions, which is why they can run for hours: they often use lower temperatures and longer cycles. Longer is not automatically more energy — temperature and motor load matter a lot.',
    concept:
      'Appliance efficiency is one half of demand-side management; when you run the appliance matters too.',
    safety:
      'Follow the appliance manual. Do not disable safety features, block vents, or run appliances in ways the manufacturer does not support.',
    tags: ['No smart meter needed'],
    poster: '/images/fridge.jpg',
  },
  {
    id: 'refrigerator-awareness',
    number: '04',
    title: 'Refrigerator Awareness',
    category: 'Energy Efficiency',
    difficulty: 'Easy',
    points: 70,
    minutes: '15 min',
    icon: 'Refrigerator',
    summary: 'Check temperature, ventilation and door habits on the appliance that never switches off.',
    objective:
      'Find out whether your fridge is set up to run efficiently, and change one habit that makes it work harder than it needs to.',
    why:
      'A refrigerator runs all day, so small inefficiencies stay with you all day. A fridge set too cold, pushed against a wall, or opened and stared into for a minute at a time wastes energy continuously. None of that requires buying anything.',
    steps: [
      'Find the recommended temperature in the manual or on the manufacturer’s label (often around 3–5 °C for the fridge compartment; check yours).',
      'Check the setting and adjust only within the manufacturer’s recommended range.',
      'Pull the fridge far enough from the wall to check that vents and coils are not blocked, then put it back safely.',
      'Check the door seal by closing the door on a sheet of paper — if it slides out easily all round, the seal may need cleaning or replacing.',
      'For one day, decide what you want before opening the door, and close it fully each time.',
    ],
    criteria: [
      'Record your current fridge temperature setting.',
      'Confirm the vents are clear and the door seals.',
      'Describe one habit you changed.',
    ],
    proof: 'photo',
    fact:
      'Every time the door opens, cold air spills out and the compressor has to work to bring the temperature back down. Opening it less often and for shorter periods reduces that work — the size of the effect depends on your fridge, room temperature and how often it happens.',
    concept:
      'Refrigeration is a large share of household demand because it is continuous; reducing waste here shifts the whole daily load curve.',
    safety:
      'Do not turn the fridge off, and do not set it warmer than the manufacturer recommends for food safety. Never block ventilation with insulation or boxes.',
    tags: ['No smart meter needed', 'Food safety aware'],
    poster: '/images/fridge.jpg',
  },
  {
    id: 'peak-hour-challenge',
    number: '05',
    title: 'Peak Hour Challenge',
    category: 'Smart Grid & Demand Response',
    difficulty: 'Medium',
    points: 120,
    minutes: '20 min',
    icon: 'Activity',
    summary: 'Learn what peak demand means, then move one flexible activity outside the busiest hour.',
    objective:
      'Understand why the grid struggles at certain hours and practise shifting a non-essential activity away from them.',
    why:
      'Electricity has to be produced at the moment it is used. When everyone runs heavy appliances at once — usually early evening — the grid needs expensive, often dirtier generation to cover the spike. Shifting a flexible load is a small, real contribution to demand response, and it costs nothing.',
    steps: [
      'Ask your household or check your supplier’s app or website for when demand in your area is typically highest. If you cannot find it, use the common early-evening window as an observation, not an assumption.',
      'List your flexible activities: laundry, dishwasher, charging devices, ironing, vacuuming.',
      'Pick one that can move without affecting anyone’s safety or work.',
      'Move it to a quieter period — later in the evening, early morning, or a weekend daytime slot if that fits your life.',
      'Observe what changed for you: convenience, noise, timing. Decide whether you would keep doing it.',
    ],
    criteria: [
      'Name the activity you moved and the window you moved it from.',
      'Explain in one sentence what peak demand is.',
      'Report whether you would repeat it.',
    ],
    proof: 'either',
    fact:
      'Demand response programmes pay or reward consumers for shifting or reducing use at specific times. The available windows, incentives and rules differ by country and supplier — and many households can participate simply by changing when they run appliances.',
    concept:
      'Peak demand is the highest level of power the system must supply at one time. Reducing the peak can avoid firing up the least efficient power plants.',
    safety:
      'Do not move essential medical, heating or cooling loads in a way that affects health or safety. Never leave running appliances unattended if the manual advises against it.',
    tags: ['No smart meter needed', 'Flexible activity'],
    poster: '/images/smart-meter.jpg',
    videoId: 'v_campus',
  },
  {
    id: 'energy-time-detective',
    number: '06',
    title: 'Energy Time Detective',
    category: 'Smart Grid & Demand Response',
    difficulty: 'Medium',
    points: 110,
    minutes: '25 min',
    icon: 'Clock',
    summary: 'Observe how your home’s electricity use changes through a normal day — without a smart meter.',
    objective:
      'Build a simple picture of when your household uses the most electricity and spot one activity that could move.',
    why:
      'You cannot manage what you have never looked at. Even without a smart meter, you can see your pattern by noticing which appliances run when. That observation is the first step to any flexible-use habit.',
    steps: [
      'Choose one ordinary day and note the times your household runs heavy appliances: cooking, laundry, hot water, heating or cooling.',
      'Write a simple timeline: morning, midday, after work or study, evening, night.',
      'Mark which blocks feel busiest and which appliances overlap in them.',
      'Identify one activity that could move by an hour or more with no real cost to you.',
      'If your household has a meter you can read, compare two readings taken at the same time on two days; otherwise rely on your timeline.',
    ],
    criteria: [
      'Show your one-day timeline with at least four time blocks.',
      'Name the busiest block and the appliances involved.',
      'Identify one activity you could reschedule.',
    ],
    proof: 'photo',
    fact:
      'Household load curves typically have a morning bump and a larger evening peak, but the shape depends on climate, work patterns and whether heating or cooling is electric. Your own pattern is the one worth acting on.',
    concept:
      'A load curve shows power demand over time. Flattening the curve is what demand-side flexibility is trying to achieve.',
    safety:
      'Do not go without heating, cooling or cooking in unsafe conditions to complete this challenge. Observation is enough.',
    tags: ['No smart meter needed', 'Observation only'],
    poster: '/images/smart-meter.jpg',
  },
  {
    id: 'smart-grid-explorer',
    number: '07',
    title: 'Smart Grid Explorer',
    category: 'Smart Grid & Demand Response',
    difficulty: 'Advanced',
    points: 180,
    minutes: '30 min',
    icon: 'Network',
    summary: 'Find out how a smart meter actually works and what data it can — and cannot — give you.',
    objective:
      'Explain the difference between a traditional meter and a smart meter, and identify what you could learn from interval data.',
    why:
      'Smart meters are often described as a fix-all. They are really sensors plus communication: they measure consumption at intervals and send readings back. Knowing this helps you ask better questions about privacy, tariffs and what a utility can actually do with the data.',
    steps: [
      'Look up whether smart meters are being rolled out in your area, and by which supplier or operator.',
      'Read one official explainer or supplier page about the meter’s features and data intervals.',
      'Note what data is collected, how often, who can access it, and whether you can opt out.',
      'Compare it with how a traditional meter is read.',
      'Write a short summary of one benefit and one concern, in your own words.',
    ],
    criteria: [
      'Cite at least one official source you read.',
      'Explain the difference between the two meter types.',
      'Name one benefit and one privacy or access concern.',
    ],
    proof: 'either',
    fact:
      'Smart meters measure consumption at intervals — commonly every 15 to 60 minutes — rather than a single cumulative reading. That is what makes time-of-use tariffs and demand-response programmes possible, but it also creates a detailed record of activity in a home.',
    concept:
      'The smart grid combines sensing, communication and control. Meters are the edge sensors; the value comes from what the system does with the data.',
    safety:
      'Do not open, move or attempt to repair a meter or its wiring. Meter work is for qualified technicians only.',
    tags: ['Research based', 'No hardware required'],
    poster: '/images/smart-meter.jpg',
  },
  {
    id: 'follow-the-sun',
    number: '08',
    title: 'Follow the Sun',
    category: 'Renewable Energy',
    difficulty: 'Medium',
    points: 100,
    minutes: '20 min',
    icon: 'Sun',
    summary: 'Discover when solar production is generally highest, then schedule one activity for that window.',
    objective:
      'Connect the sun’s daily path to the idea of using electricity when renewable generation is available.',
    why:
      'Solar output follows the sun, not your schedule. If you can run a flexible appliance in the middle of the day, you are more likely to be using cleaner electricity — and if you have panels, you are more likely to be using your own generation instead of exporting it.',
    steps: [
      'Find sunrise, solar noon and sunset for your location today using any weather app or sunrise calculator.',
      'Observe your own space: which windows get direct sun in the morning, midday and afternoon?',
      'Pick a flexible activity — laundry, charging, dishwashing — and plan it for the brightest suitable window.',
      'Run it there, and note whether anything about it was inconvenient.',
      'If you have solar panels or a local solar farm app, compare your plan with the production curve.',
    ],
    criteria: [
      'Record sunrise, solar noon and sunset for your location.',
      'Name the activity you scheduled and when.',
      'Explain what “solar noon” means in one sentence.',
    ],
    proof: 'either',
    fact:
      'Solar panels produce most on clear days around solar noon, when the sun is highest. Clouds, shading, panel angle and season all change output, so a panel’s rating is a peak figure, not a daily guarantee.',
    concept:
      'Renewable supply is variable. Matching flexible demand to generation is one way to use more of it without storage.',
    safety:
      'Do not use ladders or climb onto a roof to inspect panels. Observe from the ground or use official monitoring data.',
    tags: ['No solar panels needed', 'Flexible activity'],
    poster: '/images/solar-rooftop.jpg',
    videoId: 'v_campus',
  },
  {
    id: 'solar-energy-explainer',
    number: '09',
    title: 'Solar Energy Explainer',
    category: 'Renewable Energy',
    difficulty: 'Advanced',
    points: 200,
    minutes: '45 min',
    icon: 'Video',
    summary: 'Make a short video explaining one real benefit and one real limitation of solar energy.',
    objective:
      'Turn research into a clear explanation someone outside the course could follow in under two minutes.',
    why:
      'Explaining something is the fastest way to find out whether you understand it. Solar is also surrounded by hype in both directions; a short, honest video is more useful to your community than another infographic.',
    steps: [
      'Choose one benefit and one limitation you can support with a source (for example: no fuel needed, or output varies with weather and daylight).',
      'Write a 60–90 second script: hook, benefit, limitation, takeaway.',
      'Check every number against an official source such as an energy agency or manufacturer datasheet.',
      'Film vertically, in a bright place, with the phone steady.',
      'Post it with the tags #SolarExplainer and #RenewableEnergy and the challenge link.',
    ],
    criteria: [
      'Video is between 45 and 120 seconds.',
      'It states one benefit and one limitation.',
      'At least one claim is backed by a named source in the caption.',
    ],
    proof: 'video',
    fact:
      'Solar panels convert sunlight into direct current electricity; an inverter converts it to alternating current for home use. Output depends on irradiance, temperature, shading and the angle of the panels, which is why a “400 W” panel rarely delivers 400 W all day.',
    concept:
      'Variable renewable energy needs flexibility — storage, interconnection, or demand that can shift — to keep supply and demand balanced.',
    safety:
      'Film only what is safe to access. Do not climb on roofs, touch panel wiring or open inverter enclosures.',
    tags: ['Video required', 'Research based'],
    poster: '/images/solar-rooftop.jpg',
  },
  {
    id: 'renewable-energy-research',
    number: '10',
    title: 'Renewable Energy Research',
    category: 'Renewable Energy',
    difficulty: 'Easy',
    points: 80,
    minutes: '25 min',
    icon: 'BookOpen',
    summary: 'Find out how solar or wind contributes to the electricity mix where you live.',
    objective:
      'Compare a renewable source’s role in your region with its role nationally, using reliable data.',
    why:
      '“Renewable energy” is an abstract category until you look at your own grid. Once you know what share of your electricity comes from wind or solar, arguments about the energy transition stop being hypothetical.',
    steps: [
      'Find your country’s electricity mix from an official source (energy ministry, grid operator or statistical agency).',
      'Note the share of solar and wind, and what provides the rest.',
      'Check whether your region differs from the national average, and why.',
      'Write three bullet points: what surprised you, what the largest source is, and what you would want to see change.',
      'Share the source links with your notes.',
    ],
    criteria: [
      'Name your source and the year of the data.',
      'State the share of solar and wind in your mix.',
      'Write three observations in your own words.',
    ],
    proof: 'either',
    fact:
      'Electricity mixes vary enormously between countries and seasons. A grid with a high share of wind and solar needs more flexibility — from storage, interconnectors, flexible demand or backup generation — than one dominated by hydro or gas.',
    concept:
      'Generation mix is the share of electricity produced by each source; it is different from total energy use, which also includes transport and heating fuels.',
    safety:
      'Use official sources and be careful with outdated figures. Note the year whenever you quote a percentage.',
    tags: ['Research based', 'No hardware required'],
    poster: '/images/wind.jpg',
  },
  {
    id: 'university-energy-battle',
    number: '11',
    title: 'University Energy Battle',
    category: 'Community',
    difficulty: 'Advanced',
    points: 250,
    minutes: '60 min',
    icon: 'Swords',
    summary: 'Form a team, complete energy missions and see which faculty can learn the most this week.',
    objective:
      'Run a small team competition that combines education with practical, safe energy actions.',
    why:
      'Energy habits spread through people, not posters. A team challenge gives people a reason to try something, a deadline to do it, and someone to compare notes with — which is exactly how habits become normal.',
    steps: [
      'Form a team of three to six people and choose a team name.',
      'Pick five missions from GridUp (at least one from each category).',
      'Agree on a fair scoring rule: completion counts, not the size of claimed savings.',
      'Set a one-week window and one check-in meeting.',
      'Each member completes and shares proof for at least two missions.',
      'Submit a team summary: what you did, what surprised you, what you would keep doing.',
    ],
    criteria: [
      'Team has at least three members and a name.',
      'Five missions completed collectively, with proof.',
      'A one-page summary is shared with the community.',
    ],
    proof: 'either',
    fact:
      'Team-based energy programmes tend to work better when the competition rewards participation and learning rather than unverifiable savings claims. Comparative feedback is a strong motivator, provided it does not turn into shaming.',
    concept:
      'Community energy programmes use social norms and peer comparison to shift demand — the same idea behind utility demand-response campaigns.',
    safety:
      'Never enter plant rooms, tamper with electrical equipment or compete on unsafe behaviour. Missions must be done in your own safe environment.',
    tags: ['Team challenge', 'Campus'],
    poster: '/thumbs/campus-battle.jpg',
    videoId: 'v_campus',
  },
  {
    id: 'seven-day-smart-habit',
    number: '12',
    title: '7-Day Smart Habit',
    category: 'Community',
    difficulty: 'Medium',
    points: 150,
    minutes: '7 days',
    icon: 'CalendarCheck',
    summary: 'Pick one realistic energy habit and do it for seven days, including the boring days.',
    objective:
      'Experience how a small energy action becomes automatic when it is attached to an existing routine.',
    why:
      'Most energy advice fails not because it is wrong but because it is a one-off. Habits stick when they are tiny, specific and attached to something you already do. Seven days is long enough to notice that, and short enough to actually finish.',
    steps: [
      'Choose one action you can complete in under two minutes: switching off the strip, closing the fridge door, using eco mode, lights off when leaving a room.',
      'Attach it to an existing cue — making coffee, leaving for class, going to bed.',
      'Write the rule down in one sentence: “When I ___, I will ___.”',
      'Check in on GridUp each day with a one-line update or photo.',
      'On day seven, decide whether to keep it, change it or drop it, and say why.',
    ],
    criteria: [
      'Seven daily check-ins, even short ones.',
      'The habit is specific and under two minutes.',
      'A day-seven reflection on whether you keep it.',
    ],
    proof: 'photo',
    fact:
      'Habit research suggests that repeating an action in a stable context makes it more automatic over time, and that missing a single day does not necessarily break the process. The exact number of days varies by person and behaviour.',
    concept:
      'Demand-side change is behavioural as much as technical. Small routine shifts, repeated across many households, add up to a different load curve.',
    safety:
      'Never make a habit of switching off medical equipment or safety devices. Keep the habit inside what is safe for your household.',
    tags: ['7-day commitment', 'Any living situation'],
    poster: '/thumbs/daily-habit.jpg',
    videoId: 'v_habit',
  },
  {
    id: 'teach-someone',
    number: '13',
    title: 'Teach Someone',
    category: 'Community',
    difficulty: 'Easy',
    points: 90,
    minutes: '15 min',
    icon: 'MessageCircle',
    summary: 'Explain one useful energy habit to a family member, flatmate or friend — and see if they try it.',
    objective:
      'Practise explaining an energy concept clearly enough that someone else can act on it.',
    why:
      'A habit shared is a habit multiplied. Explaining also exposes the gaps in your own understanding: the moment someone asks “but why?” you find out whether you actually know. Keep it practical and non-preachy and people are far more likely to listen.',
    steps: [
      'Pick one habit you already understand well from a GridUp challenge.',
      'Explain it in under a minute: what to do, why it helps, what it costs (usually nothing).',
      'Ask the other person what would make it hard for them — then adapt the suggestion.',
      'Invite them to try it once, without pressure.',
      'Note their reaction and whether they tried it.',
    ],
    criteria: [
      'Explain the habit to one real person.',
      'Describe their objection or question.',
      'Say whether they tried it and what happened.',
    ],
    proof: 'either',
    fact:
      'Energy feedback studies consistently find that households respond more to specific, personal and comparative information than to generic advice. A conversation from someone they know is one of the most effective delivery mechanisms.',
    concept:
      'Social diffusion — how behaviours spread through networks — is a recognised tool in demand-side management, alongside pricing and technology.',
    safety:
      'Do not touch anyone else’s electrical installation or press them to change something they need for health or safety.',
    tags: ['Social', 'Zero cost'],
    poster: '/images/campus-team.jpg',
  },
  {
    id: 'one-community-one-mission',
    number: '14',
    title: 'One Community, One Mission',
    category: 'Community',
    difficulty: 'Medium',
    points: 130,
    minutes: '30 min',
    icon: 'Users',
    summary: 'Get three friends to complete the same challenge in the same week, then compare what happened.',
    objective:
      'See how the same energy action plays out differently in different homes, and document it together.',
    why:
      'There is no single “correct” energy habit: a flat with an electric water heater has different options from a shared house with gas. Doing the same mission as a group is a cheap way to discover that context matters, and to make the lesson stick through conversation.',
    steps: [
      'Pick a challenge everyone can realistically do this week — Standby Detective or Lighting Check work well.',
      'Create a group chat and agree a completion day.',
      'Each person does the challenge in their own home and posts proof with #OneCommunityOneMission.',
      'Collect one surprising finding from each person.',
      'Write a short group note: three differences between your homes and one thing everyone can keep doing.',
    ],
    criteria: [
      'At least three people complete the same challenge.',
      'Each person shares proof.',
      'A group note lists three differences you found.',
    ],
    proof: 'either',
    fact:
      'Households with the same income and size can have very different load profiles depending on heating systems, appliances, work patterns and building quality. General advice has to be adapted to the home.',
    concept:
      'Demand flexibility is context-dependent; aggregating many small, diverse actions is how virtual power plants and community energy schemes work.',
    safety:
      'Everyone completes the challenge in their own home and decides what is safe for their household. Never compare or pressure people about medical equipment.',
    tags: ['Social', 'Group of 3+'],
    poster: '/images/campus-team.jpg',
    videoId: 'v_campus',
  },
];

export const challengesById = Object.fromEntries(challenges.map((c) => [c.id, c]));

export const challengeById = (id) => challengesById[id] || null;

export const categoryMeta = {
  'Energy Efficiency': { color: '#164B40', tint: '#E7F2E8' },
  'Smart Grid & Demand Response': { color: '#1F5A78', tint: '#E6F0F5' },
  'Renewable Energy': { color: '#7A5B12', tint: '#FAF2DA' },
  Community: { color: '#6A3E6E', tint: '#F4EAF5' },
};
