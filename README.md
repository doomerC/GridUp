# GridUp — Make Smart Energy a Daily Habit

A social energy platform: a scrolling feed, short vertical vlogs, 14 practical challenges,
a gamified profile, leaderboards and rewards. Built with React + Vite, React Router, plain CSS,
Lucide icons, Recharts and optional Supabase (auth, Postgres, Storage).

The social experience attracts users. The challenges educate them. The rewards motivate them.

---

## Quick start

```bash
cd "local app sc"
npm install
npm run dev
```

Open **http://127.0.0.1:5173**.

The app opens on the sign-in screen. Supabase is not required: choose
**“Continue with the demo account”** and the seeded feed loads (posts, vlogs, completed
challenges, badges and 1,240 points). The feed is the default route after sign-in.

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build
```

---

## The provided videos

Four real MP4 clips were in the project root. They are the demo vlog library; no stock video is
used. Copies are served from `public/videos`, and the thumbnails in `public/thumbs` were
extracted as frames from those same files so the posters always match the footage.

| Original file | Served as | Creator | Category | Challenge | Used in |
| --- | --- | --- | --- | --- | --- |
| `Vidéo sans titre (4).mp4` | `public/videos/standby-audit.mp4` | Leo Martins | Energy Saving / Daily Habits | Standby Detective | Home feed, Vlogs, Explore, Leo's profile |
| `Vidéo sans titre (5).mp4` | `public/videos/daily-habit.mp4` | Maya Chen | Daily Habits / Smart Homes | 7-Day Smart Habit | Home feed, Vlogs, Explore, stories |
| `Vidéo sans titre (6).mp4` | `public/videos/campus-battle.mp4` | Sofia Alvarez | University Challenges / Energy Saving | University Energy Battle | Home feed, Vlogs, Explore, stories |
| `Vidéo sans titre (7).mp4` | `public/videos/gridup-tour.mp4` | GridUp Official | Green Technology / Smart Homes | — (app tour) | Home feed, Vlogs, Explore, stories |

The originals are kept in the project root untouched.

**Playback:** the feed opens videos in a modal (`<video controls>`), and the Vlogs page uses a
vertical scroll-snap player where only the active slide plays. Sound is **muted by default**
everywhere; there is an explicit sound toggle. Videos are `playsInline` and loop in the vlog feed.

---

## What is implemented

### Home feed (`/`)
- Story-style activity bar with viewer (progress, prev/next, challenge link).
- Filters: For you, Following, Challenges, Educational tips.
- Posts with avatar, username, university, video/photo/tip media, caption, challenge tag,
  like, comment, share, follow, comment preview and inline comment thread.
- Video lightbox with creator info, follow, caption, tags, challenge link, like/comment/share.
- Loading skeletons, empty states and end-of-feed prompt.

### Vlogs (`/vlogs`)
- Full-height vertical scroll-snap feed using the four provided clips.
- Six category filters, creator follow, like, comment sheet, share and challenge links.
- Mute by default with a sound control, play/pause overlay, poster thumbnails, progress dots.
- User-uploaded vertical videos appear here as well (in demo mode they last for the session).

### Challenges (`/challenges`, `/challenges/:id`)
Fourteen challenges across Energy Efficiency, Smart Grid & Demand Response, Renewable Energy and
Community — each with title, summary, learning objective, why it matters, numbered steps,
estimated time, difficulty, points, category, completion criteria, optional proof, an educational
fact, a smart-grid concept and a safety note.

Completing a challenge:
1. opens a completion sheet with an optional photo/video and a caption;
2. awards points once, records the completion, adds a notification and unlocks badges;
3. optionally publishes the caption + proof to the Home feed alongside the challenge tag
   (sharing adds a one-off **+25 points** for that challenge; challenge points themselves are never repeatable).

Security/safety content is deliberately conservative: no challenge asks anyone to switch off
medical equipment, alarms or essential services, and no precise electricity savings are invented.

### Explore (`/explore`)
Visual mosaic of video posters and photos, search, category chips (Vlogs, Photos, Challenges,
Solar, Smart home, Campus), post/video lightboxes, popular creators and campus competitions.

### Leaderboard (`/leaderboard`)
Friends, University, Weekly, Monthly and Global boards with podium, table, movement indicators and
a personalised “next target” insight. All names are demo accounts.

### Rewards (`/rewards`)
Points balance and level progress, level ladder, badge collection, a Recharts breakdown of points
by category, an honest rewards catalogue (real in-product rewards vs. clearly labelled demo
partner vouchers), points rules and a printable certificate.

Levels: Beginner → Energy Explorer → Smart Citizen → Green Champion → Grid Master.
Badges: First Challenge, Seven-Day Habit, Renewable Energy Explorer, Community Helper,
University Champion.

### Profile (`/profile`, `/u/:username`)
Cover, avatar, bio, university, location, followers/following, points, level, tabs for Posts,
Videos, Challenges and Badges, an activity chart, edit-profile modal and share profile.

### Notifications (`/notifications`)
Likes, comments, follows, challenge completions, deadlines, new community challenges and reward
achievements, with unread state and “mark all read”.

### Reading and writing
- Likes, comments, follows, filters, challenge completion and posts all update instantly and are
  persisted to `localStorage` in demo mode.
- The demo user starts with 3 completed challenges, 3 badges, 1,240 points, seeded follows,
  comments and notifications.

---

## Supabase (optional)

GridUp runs fully without Supabase. To use real accounts, Postgres and storage:

1. Create a Supabase project.
2. Open **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql). It creates:
   `profiles`, `posts`, `post_likes`, `comments`, `follows`, `challenge_completions`,
   `notifications`, the public `gridup-media` storage bucket and Row Level Security policies.
   A trigger creates a profile automatically on sign-up.
3. Copy `.env.example` to `.env` and set:

   ```env
   VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_ANON_PUBLIC_KEY
   VITE_SUPABASE_BUCKET=gridup-media
   ```

4. Restart `npm run dev`.

Only the **anon public** key belongs in a Vite app. Never put the service role key in the client.

With Supabase configured:
- the sign-in / create-account form is enabled;
- email/password auth is used, and a profile row is ensured for the session user;
- photo/video uploads go to `gridup-media` and return public URLs;
- posts, likes, comments, follows and completions are mirrored to Postgres (the UI stays instant
  and local state remains the source of truth for the session);
- the demo account is still available.

### RLS summary

| Table | Read | Write |
| --- | --- | --- |
| `profiles` | public | own row only |
| `posts` | public | `auth.uid() = author_id` |
| `post_likes` | public | own likes |
| `comments` | public | own comments |
| `follows` | public | own follow rows |
| `challenge_completions` | public | own completions |
| `notifications` | own only | own updates |

Storage: public read, authenticated upload/delete inside a folder named after `auth.uid()`.

---

## Project structure

```
local app sc/
├─ index.html, vite.config.js, package.json
├─ public/
│  ├─ videos/          four provided clips (renamed)
│  ├─ thumbs/          posters extracted from those clips
│  └─ images/          supporting demo photography
├─ src/
│  ├─ main.jsx, App.jsx
│  ├─ components/      AppLayout, PostCard, VideoModal, Stories, CreateModal,
│  │                   ChallengeCard, CommentThread, ui primitives
│  ├─ pages/           Home, Vlogs, Explore, Challenges, ChallengeDetail,
│  │                   Leaderboard, Rewards, Profile, Notifications, PostPage, Login
│  ├─ store/           AppContext (state, persistence, auth, points, badges)
│  ├─ data/            users, posts, videos, 14 challenges, gamification
│  ├─ lib/             supabase client, optional Postgres repo, utils
│  └─ styles/          base, layout, components, pages
└─ supabase/schema.sql
```

---

## Demo data and limitations

- **Demo-only content.** Creators, posts, leaderboards, notifications and images are seeded demo
  content. Universities and names are illustrative.
- **Rewards.** Certificates, badges and community spotlights are real in-product mechanics.
  Partner vouchers/discounts are explicitly labelled **Demo**; no partner is live and no code can
  be issued.
- **Demo uploads** use object URLs, so they survive navigation but not a reload. Configure Supabase
  Storage to persist media. Challenge proof uploads behave the same way.
- **Postgres mirroring** has not been executed against a live Supabase project in this build (no
  credentials were provided), so treat the schema + repo integration as ready-to-run, not verified
  end-to-end. The demo experience does not depend on it.
- **Vlog categories:** the four clips cover Energy Saving, Daily Habits, Smart Homes, University
  Challenges and Green Technology. The Solar Energy filter shows an honest empty state rather than
  mislabelling an unrelated clip.
- **Charts** on Profile and Rewards are labelled as sample/demo activity; they are not measured
  electricity consumption. No savings figures are claimed anywhere.
- **Supabase not configured:** email sign-in is disabled with an inline explanation; use the demo
  account.

## Testing performed

- `npm run build` completes successfully.
- Manual browser checks at 1440×950 and 390×844: login → demo feed, all sidebar and mobile
  navigation items, feed filters, like, comment, follow, story viewer, video lightbox and vlog
  feed playback, challenge detail and completion (points, notification, feed post), profile tabs and
  edit modal, leaderboard tabs, rewards/certificate, notifications and the create-post flow.
- No console errors; only React Router v7 future-flag warnings.
- Video files and thumbnails return HTTP 200 from the dev server and play in the app.

## License

MIT License - Copyright (c) 2026 Nada Bennour. See [LICENSE](LICENSE).
