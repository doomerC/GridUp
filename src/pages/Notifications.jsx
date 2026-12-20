import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AlarmClock,
  Bell,
  CheckCheck,
  Gift,
  Heart,
  MessageCircle,
  Sparkles,
  Trophy,
  UserPlus,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { getUser } from '../data/users';
import { Avatar } from '../components/ui';
import { cx } from '../lib/utils';

const ICONS = {
  like: Heart,
  comment: MessageCircle,
  follow: UserPlus,
  challenge: Trophy,
  deadline: AlarmClock,
  reward: Gift,
  achievement: Sparkles,
};

const TINTS = {
  like: { bg: '#FDECEC', fg: '#B44343' },
  comment: { bg: '#E9F1F6', fg: '#2F6C8A' },
  follow: { bg: '#E9F3E9', fg: '#2A6B4E' },
  challenge: { bg: '#E7F2E8', fg: '#164B40' },
  deadline: { bg: '#FBF1DF', fg: '#8A5B12' },
  reward: { bg: '#F4EAF5', fg: '#6A3E6E' },
  achievement: { bg: '#EDF5DE', fg: '#3C6B2A' },
};

export default function Notifications() {
  const { notifications, markAllNotificationsRead, markNotificationRead, unreadCount } = useApp();

  const groups = useMemo(() => {
    const today = notifications.filter((n) => !n.time.includes('d'));
    const earlier = notifications.filter((n) => n.time.includes('d'));
    return [
      { label: 'New', items: today },
      { label: 'Earlier', items: earlier },
    ].filter((group) => group.items.length > 0);
  }, [notifications]);

  return (
    <div className="page notifications-page">
      <header className="page-head notif-head">
        <div>
          <h1>Notifications</h1>
          <p>{unreadCount > 0 ? `${unreadCount} unread update${unreadCount === 1 ? '' : 's'}.` : 'You are all caught up.'}</p>
        </div>
        <button
          type="button"
          className="btn btn-ghost small"
          onClick={markAllNotificationsRead}
          disabled={unreadCount === 0}
        >
          <CheckCheck size={15} /> Mark all read
        </button>
      </header>

      {notifications.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">
            <Bell size={22} />
          </span>
          <h3>Nothing yet</h3>
          <p>Likes, comments and challenge updates will appear here.</p>
        </div>
      ) : (
        groups.map((group) => (
          <section className="notif-group" key={group.label}>
            <h2>{group.label}</h2>
            <ul>
              {group.items.map((item) => {
                const Icon = ICONS[item.type] || Bell;
                const tint = TINTS[item.type] || TINTS.challenge;
                const actor = item.userId ? getUser(item.userId) : null;
                const content = (
                  <>
                    <span className="notif-icon" style={{ background: tint.bg, color: tint.fg }}>
                      <Icon size={17} />
                    </span>
                    {actor ? (
                      <Avatar user={actor} size={34} className="notif-avatar" />
                    ) : null}
                    <div className="notif-text">
                      <p>
                        {actor && <strong>{actor.username} </strong>}
                        {item.text}
                      </p>
                      <span>{item.time} ago</span>
                    </div>
                    {!item.read && <span className="unread-dot" aria-label="Unread" />}
                  </>
                );

                const target =
                  item.type === 'challenge' || item.type === 'deadline'
                    ? '/challenges'
                    : item.type === 'reward' || item.type === 'achievement'
                    ? '/rewards'
                    : '/';

                return (
                  <li key={item.id} className={cx('notif-item', !item.read && 'unread')}>
                    <Link
                      to={target}
                      onClick={() => markNotificationRead(item.id)}
                      className="notif-link"
                    >
                      {content}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))
      )}

      <p className="notif-note">
        Notifications are generated from your activity in this demo. With Supabase configured, the
        same records can be stored per user with row-level security.
      </p>
    </div>
  );
}
