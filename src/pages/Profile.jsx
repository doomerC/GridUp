import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BadgeCheck,
  CalendarCheck,
  CalendarDays,
  Check,
  GraduationCap,
  HeartHandshake,
  Grid3X3,
  Heart,
  MapPin,
  Pencil,
  Play,
  Share2,
  Sparkles,
  Trophy,
  UserPlus,
  Video,
  X,
  Zap,
  Sun,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { users } from '../data/users';
import { challenges } from '../data/challenges';
import { videos as seedVideos, videosById } from '../data/videos';
import { badges, badgeStatus, levelInfo, LEVELS } from '../data/gamification';
import { Avatar, EmptyState, ProgressBar } from '../components/ui';
import ChallengeCard from '../components/ChallengeCard';
import VideoModal from '../components/VideoModal';
import PostCard from '../components/PostCard';
import { cx, formatCount, formatNumber } from '../lib/utils';

const BADGE_ICONS = { Zap, CalendarCheck, Sun, HeartHandshake, Trophy };

const TABS = [
  { id: 'posts', label: 'Posts', icon: Grid3X3 },
  { id: 'videos', label: 'Videos', icon: Video },
  { id: 'challenges', label: 'Challenges', icon: Trophy },
  { id: 'badges', label: 'Badges', icon: Sparkles },
];

const WEEK = [
  { day: 'Mon', points: 120 },
  { day: 'Tue', points: 60 },
  { day: 'Wed', points: 220 },
  { day: 'Thu', points: 0 },
  { day: 'Fri', points: 180 },
  { day: 'Sat', points: 340 },
  { day: 'Sun', points: 260 },
];

export default function Profile() {
  const { username } = useParams();
  const {
    currentUser,
    profile,
    posts,
    completed,
    follows,
    toggleFollow,
    followerCount,
    share,
    updateProfile,
    isSupabaseConfigured,
  } = useApp();
  const [tab, setTab] = useState('posts');
  const [activeVideo, setActiveVideo] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [editOpen, setEditOpen] = useState(false);

  const other = username ? users.find((user) => user.username.toLowerCase() === username.toLowerCase()) : null;
  const person = username ? other : currentUser;
  const isOwn = !username || (other && other.id === currentUser.id);

  if (!person) {
    return (
      <div className="page">
        <EmptyState
          icon={UserPlus}
          title="Profile not found"
          body="That username is not part of this GridUp community."
          action={
            <Link to="/explore" className="btn btn-primary">
              Explore creators
            </Link>
          }
        />
      </div>
    );
  }

  const personPosts = posts
    .filter((post) => post.authorId === person.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const personVideos = [
    ...seedVideos.filter((video) => video.creatorId === person.id),
    ...personPosts
      .filter((post) => post.videoUrl)
      .map((post) => ({
        id: `local_${post.id}`,
        src: post.videoUrl,
        poster: null,
        caption: post.caption,
        creatorId: post.authorId,
        challengeId: post.challengeId,
        tags: post.tags,
        stats: post.stats,
        postId: post.id,
        duration: '0:10',
      })),
  ];

  const completedForPerson = isOwn
    ? completed
    : Array.from(new Set(personPosts.map((post) => post.challengeId).filter(Boolean)));
  const personChallenges = challenges.filter((challenge) =>
    completedForPerson.includes(challenge.id)
  );

  const earnedBadges = badges.filter((badge) => badgeStatus(badge.id, completedForPerson));
  const points = isOwn ? currentUser.points : person.points;
  const level = levelInfo(points);
  const following = isOwn ? currentUser.following : person.following;
  const followers = isOwn ? currentUser.followers : followerCount(person);
  const joined = person.joined;

  const handleShare = () =>
    share({
      title: `${person.name} on GridUp`,
      text: person.bio,
      url: `${window.location.origin}/u/${person.username}`,
    });

  return (
    <div className="page profile-page">
      <section className="profile-hero">
        <div className="profile-cover">
          <span className="cover-grid" />
          <span className="cover-bolt">⚡</span>
        </div>
        <div className="profile-head">
          <div className="profile-avatar-wrap">
            <Avatar user={person} size={96} className="profile-avatar" />
            <span className="profile-level-dot">
              <Sparkles size={13} /> {level.name}
            </span>
          </div>

          <div className="profile-identity">
            <h1>
              {person.name}
              {person.verified && <BadgeCheck size={19} className="verified" />}
            </h1>
            <span className="profile-username">@{person.username}</span>
            <p className="profile-bio">{isOwn ? profile.bio : person.bio}</p>
            <div className="profile-meta">
              <span>
                <GraduationCap size={15} /> {(isOwn ? profile.university : person.university) || 'Independent'}
              </span>
              <span>
                <MapPin size={15} /> {(isOwn ? profile.location : person.location) || 'Somewhere on the grid'}
              </span>
              <span>
                <CalendarDays size={15} /> Joined {joined || '2026'}
              </span>
            </div>
          </div>

          <div className="profile-actions">
            {isOwn ? (
              <>
                <button type="button" className="btn btn-primary" onClick={() => setEditOpen(true)}>
                  <Pencil size={15} /> Edit profile
                </button>
                <button type="button" className="btn btn-ghost" onClick={handleShare}>
                  <Share2 size={15} /> Share
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className={cx('btn', follows.includes(person.id) ? 'btn-ghost' : 'btn-primary')}
                  onClick={() => toggleFollow(person.id)}
                >
                  {follows.includes(person.id) ? <Check size={15} /> : <UserPlus size={15} />}
                  {follows.includes(person.id) ? 'Following' : 'Follow'}
                </button>
                <button type="button" className="btn btn-ghost" onClick={handleShare}>
                  <Share2 size={15} /> Share
                </button>
              </>
            )}
          </div>
        </div>

        <div className="profile-stats">
          <div>
            <strong>{personPosts.length}</strong>
            <span>Posts</span>
          </div>
          <div>
            <strong>{formatCount(followers)}</strong>
            <span>Followers</span>
          </div>
          <div>
            <strong>{formatCount(following)}</strong>
            <span>Following</span>
          </div>
          <div>
            <strong>{formatNumber(points)}</strong>
            <span>Points</span>
          </div>
          <div className="profile-level-card">
            <div className="plc-top">
              <span>{level.name}</span>
              <em>{level.next ? `${formatNumber(level.toNext)} to ${level.next}` : 'Top level'}</em>
            </div>
            <ProgressBar value={level.progress} />
            <div className="plc-levels">
              {LEVELS.map((item) => (
                <span key={item.name} className={cx('plc-dot', points >= item.min && 'reached')} title={item.name} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="profile-tabs" role="tablist">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={cx('profile-tab', tab === id && 'active')}
            onClick={() => setTab(id)}
          >
            <Icon size={16} /> {label}
            {id === 'badges' && <em>{earnedBadges.length}</em>}
            {id === 'challenges' && <em>{personChallenges.length}</em>}
          </button>
        ))}
      </div>

      {tab === 'posts' && (
        <div className="profile-grid">
          {personPosts.length === 0 ? (
            <EmptyState
              icon={Grid3X3}
              title={isOwn ? 'You have not posted yet' : 'No posts yet'}
              body={
                isOwn
                  ? 'Complete a challenge or share a small win — your feed is waiting.'
                  : 'When they share something, it will appear here.'
              }
              action={
                isOwn ? (
                  <Link to="/challenges" className="btn btn-primary">
                    Find a challenge
                  </Link>
                ) : null
              }
            />
          ) : (
            personPosts.map((post) => {
              const video = post.videoId ? videosById[post.videoId] : null;
              const thumb = video?.poster || post.image || post.poster;
              return (
                <button
                  type="button"
                  key={post.id}
                  className="profile-tile"
                  onClick={() => {
                    if (post.kind === 'video' && (post.videoUrl || video)) {
                      setActiveVideo({
                        id: post.videoId || post.id,
                        src: post.videoUrl || video?.src,
                        poster: video?.poster || post.poster,
                        caption: post.caption,
                        creatorId: post.authorId,
                        challengeId: post.challengeId,
                        tags: post.tags,
                        stats: post.stats,
                        postId: post.id,
                      });
                    } else {
                      setSelectedPost(post);
                    }
                  }}
                >
                  {thumb ? (
                    <img src={thumb} alt="" loading="lazy" />
                  ) : (
                    <div className="tile-tip">
                      <Sparkles size={18} />
                      <p>{post.caption?.slice(0, 90)}</p>
                    </div>
                  )}
                  <span className="tile-hover">
                    <span>
                      <Heart size={15} /> {formatCount(post.stats?.likes || 0)}
                    </span>
                    {post.kind === 'video' && <Play size={18} />}
                  </span>
                </button>
              );
            })
          )}
        </div>
      )}

      {tab === 'videos' && (
        <div className="profile-grid video-grid">
          {personVideos.length === 0 ? (
            <EmptyState
              icon={Video}
              title="No vlogs yet"
              body="Short vertical clips from challenges will show up here."
            />
          ) : (
            personVideos.map((video) => (
              <button type="button" key={video.id} className="profile-tile" onClick={() => setActiveVideo(video)}>
                <img src={video.poster || '/images/campus-team.jpg'} alt="" loading="lazy" />
                <span className="tile-hover">
                  <span>
                    <Play size={15} /> {video.duration}
                  </span>
                </span>
                <span className="video-tile-cat">{video.category || 'Vlog'}</span>
              </button>
            ))
          )}
        </div>
      )}

      {tab === 'challenges' && (
        <div className="profile-challenges">
          {personChallenges.length === 0 ? (
            <EmptyState
              icon={Trophy}
              title={isOwn ? 'No challenges completed yet' : 'No challenge posts yet'}
              body="Pick a challenge from the list — most take ten to twenty minutes."
              action={
                <Link to="/challenges" className="btn btn-primary">
                  Browse challenges
                </Link>
              }
            />
          ) : (
            <div className="challenge-grid wide-grid">
              {personChallenges.map((challenge) => (
                <ChallengeCard
                  key={challenge.id}
                  challenge={challenge}
                  completed={completedForPerson.includes(challenge.id)}
                />
              ))}
            </div>
          )}

          {isOwn && (
            <section className="profile-activity">
              <header className="section-head">
                <h2>This week</h2>
                <span className="section-sub">Sample activity for the demo account — not measured consumption.</span>
              </header>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={WEEK} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="pointsFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#164B40" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#164B40" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#E3EDE4" vertical={false} />
                    <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: '#6B7F7A', fontSize: 12 }} />
                    <YAxis tickLine={false} axisLine={false} tick={{ fill: '#6B7F7A', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: '1px solid #E3EDE4', fontSize: 12 }}
                      formatter={(value) => [`${value} pts`, 'Points']}
                    />
                    <Area type="monotone" dataKey="points" stroke="#164B40" strokeWidth={2.4} fill="url(#pointsFill)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>
          )}
        </div>
      )}

      {tab === 'badges' && (
        <div className="badge-grid">
          {badges.map((badge) => {
            const earned = badgeStatus(badge.id, completedForPerson);
            const Icon = BADGE_ICONS[badge.icon] || Sparkles;
            return (
              <article className={cx('badge-card', !earned && 'locked')} key={badge.id}>
                <span className="badge-icon" style={{ background: earned ? badge.tint : '#EEF3EE', color: earned ? badge.tone : '#9BAEA6' }}>
                  <Icon size={26} />
                </span>
                <div>
                  <h3>{badge.name}</h3>
                  <p>{badge.description}</p>
                  <span className={cx('badge-state', earned && 'earned')}>
                    {earned ? 'Unlocked' : 'Locked'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {isOwn && points > 0 && (
        <div className="profile-foot">
          <Sparkles size={16} /> {isSupabaseConfigured ? 'Profile synced with Supabase.' : 'Demo profile stored in this browser.'}
        </div>
      )}

      {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}

      {selectedPost && (
        <div className="modal-backdrop" onClick={() => setSelectedPost(null)}>
          <div className="post-modal" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelectedPost(null)} aria-label="Close post">
              <X size={20} />
            </button>
            <PostCard post={selectedPost} detail />
          </div>
        </div>
      )}

      {editOpen && <EditProfileModal onClose={() => setEditOpen(false)} />}
    </div>
  );
}

function EditProfileModal({ onClose }) {
  const { profile, updateProfile } = useApp();
  const [form, setForm] = useState(profile);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form
        className="edit-modal"
        onClick={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          updateProfile(form);
          onClose();
        }}
      >
        <header className="complete-head">
          <div>
            <h2>Edit profile</h2>
            <p>Keep it short — people read the bio in the feed.</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
        </header>
        <div className="edit-body">
          <label className="field">
            <span>Name</span>
            <input value={form.name} onChange={set('name')} maxLength={50} required />
          </label>
          <label className="field">
            <span>Username</span>
            <input value={form.username} onChange={set('username')} maxLength={24} required />
          </label>
          <label className="field">
            <span>Bio</span>
            <textarea value={form.bio} onChange={set('bio')} rows={3} maxLength={180} />
          </label>
          <label className="field">
            <span>University</span>
            <input value={form.university} onChange={set('university')} maxLength={80} />
          </label>
          <label className="field">
            <span>Location</span>
            <input value={form.location} onChange={set('location')} maxLength={80} />
          </label>
        </div>
        <footer className="create-foot">
          <span className="char-count">Saved in this browser in demo mode.</span>
          <div className="create-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save profile
            </button>
          </div>
        </footer>
      </form>
    </div>
  );
}
