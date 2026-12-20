import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  Compass,
  Gift,
  Home,
  LogOut,
  Plus,
  Trophy,
  User,
  Video,
  X,
  Zap,
  ArrowRight,
  Flame,
  TrendingUp,
  GraduationCap,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { getUser, users } from '../data/users';
import { challenges, challengesById } from '../data/challenges';
import { leaderboards } from '../data/gamification';
import { levelInfo } from '../data/gamification';
import { Avatar, Toasts } from './ui';
import CreateModal from './CreateModal';
import { cx, formatNumber, timeAgo } from '../lib/utils';

const NAV = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/challenges', label: 'Challenges', icon: Trophy },
  { to: '/vlogs', label: 'Vlogs', icon: Video },
  { to: '/leaderboard', label: 'Leaderboard', icon: BarChart3 },
  { to: '/rewards', label: 'Rewards', icon: Gift },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function AppLayout() {
  const { toasts, unreadCount, currentUser, logout } = useApp();
  const [createOpen, setCreateOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isVlogs = location.pathname.startsWith('/vlogs');
  const level = levelInfo(currentUser.points);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [location.pathname]);

  return (
    <div className={cx('app-shell', isVlogs && 'shell-vlogs')}>
      <Sidebar onCreate={() => setCreateOpen(true)} />

      <main className="app-main">
        <header className="mobile-topbar">
          <Link to="/" className="brand small" aria-label="GridUp home">
            <span className="brand-mark">
              <Zap size={17} fill="currentColor" />
            </span>
            <span className="brand-word">GridUp</span>
          </Link>
          <div className="topbar-actions">
            <Link to="/notifications" className="icon-btn" aria-label="Notifications">
              <Bell size={20} />
              {unreadCount > 0 && <span className="badge-dot">{unreadCount}</span>}
            </Link>
            <Link to="/profile" aria-label="Your profile">
              <Avatar user={currentUser} size={32} />
            </Link>
            <button
              type="button"
              className="icon-btn"
              aria-label="Sign out"
              onClick={async () => {
                await logout();
                navigate('/login');
              }}
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <Outlet context={{ openCreate: () => setCreateOpen(true) }} />
      </main>

      <RightRail currentUser={currentUser} level={level} hidden={isVlogs} />

      <nav className="mobile-nav" aria-label="Primary">
        <NavLink to="/" end className={({ isActive }) => cx('mnav-item', isActive && 'active')}>
          <Home size={21} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/explore" className={({ isActive }) => cx('mnav-item', isActive && 'active')}>
          <Compass size={21} />
          <span>Explore</span>
        </NavLink>
        <button type="button" className="mnav-create" onClick={() => setCreateOpen(true)} aria-label="Create post">
          <Plus size={24} />
        </button>
        <NavLink to="/challenges" className={({ isActive }) => cx('mnav-item', isActive && 'active')}>
          <Trophy size={21} />
          <span>Challenges</span>
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => cx('mnav-item', isActive && 'active')}>
          <User size={21} />
          <span>Profile</span>
        </NavLink>
      </nav>

      {createOpen && <CreateModal onClose={() => setCreateOpen(false)} />}
      <Toasts toasts={toasts} />


    </div>
  );
}

function Sidebar({ onCreate }) {
  const { currentUser, unreadCount, logout } = useApp();
  const navigate = useNavigate();
  const level = levelInfo(currentUser.points);

  return (
    <aside className="sidebar">
      <Link to="/" className="brand" aria-label="GridUp home">
        <span className="brand-mark">
          <Zap size={20} fill="currentColor" />
        </span>
        <span>
          <span className="brand-word">GridUp</span>
          <span className="brand-tag">Make smart energy a daily habit.</span>
        </span>
      </Link>

      <nav className="side-nav" aria-label="Main navigation">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => cx('side-link', isActive && 'active')}
          >
            <Icon size={21} strokeWidth={1.9} />
            <span>{label}</span>
          </NavLink>
        ))}
        <NavLink to="/notifications" className={({ isActive }) => cx('side-link', isActive && 'active')}>
          <Bell size={21} strokeWidth={1.9} />
          <span>Notifications</span>
          {unreadCount > 0 && <em className="nav-count">{unreadCount}</em>}
        </NavLink>
      </nav>

      <button type="button" className="btn btn-create" onClick={onCreate}>
        <Plus size={18} /> Create post
      </button>

      <div className="side-spacer" />

      <Link to="/rewards" className="side-points">
        <div className="side-points-row">
          <span>Your impact</span>
          <strong>{formatNumber(currentUser.points)} pts</strong>
        </div>
        <div className="mini-progress">
          <span style={{ width: `${Math.round(level.progress * 100)}%` }} />
        </div>
        <div className="side-points-meta">
          <span>{level.name}</span>
          <span>{level.next ? `${formatNumber(level.toNext)} to ${level.next}` : 'Top level'}</span>
        </div>
      </Link>

      <div className="side-user-row">
        <Link to="/profile" className="side-user">
          <Avatar user={currentUser} size={36} />
          <div>
            <strong>{currentUser.username}</strong>
            <span>{level.name}</span>
          </div>
        </Link>
        <button
          type="button"
          className="icon-btn side-logout"
          aria-label="Sign out"
          title="Sign out"
          onClick={async () => {
            await logout();
            navigate('/login');
          }}
        >
          <LogOut size={17} />
        </button>
      </div>
    </aside>
  );
}

function RightRail({ currentUser, level, hidden }) {
  const { completed, follows, toggleFollow } = useApp();
  const today = new Date();
  const dailyChallenge = useMemo(() => {
    const open = challenges.filter((c) => !completed.includes(c.id));
    if (!open.length) return challenges[0];
    const seed = today.getFullYear() + today.getMonth() + today.getDate();
    return open[seed % open.length];
  }, [completed, today]);

  const weekly = leaderboards.Weekly.slice(0, 3);
  const suggestions = users
    .filter((u) => u.id !== currentUser.id && u.id !== 'u_gridup' && !follows.includes(u.id))
    .slice(0, 3);

  if (hidden) return <div className="right-rail hidden" aria-hidden="true" />;

  return (
    <aside className="right-rail">
      <section className="rail-card daily-card">
        <header className="rail-head">
          <h2>Daily challenge</h2>
          <span className="rail-pill">
            <Flame size={12} /> 7-day streak
          </span>
        </header>
        <span className="daily-cat">{dailyChallenge.category}</span>
        <h3>{dailyChallenge.title}</h3>
        <p>{dailyChallenge.summary}</p>
        <div className="daily-meta">
          <span>{dailyChallenge.minutes}</span>
          <span>·</span>
          <span>{dailyChallenge.difficulty}</span>
          <strong>+{dailyChallenge.points} pts</strong>
        </div>
        <Link to={`/challenges/${dailyChallenge.id}`} className="btn btn-lime full">
          Do this challenge <ArrowRight size={16} />
        </Link>
      </section>

      <section className="rail-card">
        <header className="rail-head">
          <h2>
            <TrendingUp size={15} /> Trending
          </h2>
          <Link to="/explore" className="rail-link">
            Explore
          </Link>
        </header>
        <ul className="trend-list">
          {[
            { tag: '#UniversityEnergyBattle', meta: '2.4K posts' },
            { tag: '#StandbyDetective', meta: '1.8K posts' },
            { tag: '#7DaySmartHabit', meta: '1.2K posts' },
            { tag: '#FollowTheSun', meta: '986 posts' },
          ].map((topic) => (
            <li key={topic.tag}>
              <Link to={`/explore?q=${encodeURIComponent(topic.tag.replace('#', ''))}`}>
                <strong>{topic.tag}</strong>
                <span>{topic.meta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rail-card">
        <header className="rail-head">
          <h2>Weekly leaderboard</h2>
          <Link to="/leaderboard" className="rail-link">
            See all
          </Link>
        </header>
        <ol className="mini-board">
          {weekly.map((person, index) => (
            <li key={person.id + index}>
              <span className={cx('rank', index === 0 && 'gold')}>{index + 1}</span>
              <Avatar user={person} size={30} />
              <div>
                <strong>{person.isYou ? 'You' : person.username}</strong>
                <span>{person.university}</span>
              </div>
              <em>{formatNumber(person.points)}</em>
            </li>
          ))}
        </ol>
      </section>

      <section className="rail-card">
        <header className="rail-head">
          <h2>Suggested for you</h2>
        </header>
        <ul className="suggest-list">
          {suggestions.map((person) => (
            <li key={person.id}>
              <Link to={`/u/${person.username}`} className="suggest-user">
                <Avatar user={person} size={34} />
                <div>
                  <strong>{person.username}</strong>
                  <span>{person.university}</span>
                </div>
              </Link>
              <button type="button" className="btn btn-follow small" onClick={() => toggleFollow(person.id)}>
                Follow
              </button>
            </li>
          ))}
        </ul>
      </section>

      <p className="rail-foot">
        GridUp demo · real vlogs from the project · <Link to="/rewards">how rewards work</Link>
      </p>
    </aside>
  );
}
