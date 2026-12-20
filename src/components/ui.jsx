import React from 'react';
import { BadgeCheck, Loader2, Sparkles } from 'lucide-react';
import { cx, formatNumber } from '../lib/utils';

export function Avatar({ user, size = 44, ring = false, className = '', onClick }) {
  const name = user?.name || 'GridUp member';
  const initials =
    user?.initials ||
    name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  const base = user?.color || '#164B40';
  const accent = user?.accent || '#B6DF80';
  return (
    <span
      className={cx('avatar', ring && 'avatar-ring', className)}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(10, size * 0.34),
        background: `linear-gradient(145deg, ${base}, ${accent})`,
        color: '#0C2B25',
      }}
      onClick={onClick}
      aria-label={name}
      role={onClick ? 'button' : undefined}
    >
      {initials}
    </span>
  );
}

export function VerifiedName({ user }) {
  return (
    <span className="name-inline">
      {user?.name}
      {user?.verified && <BadgeCheck size={15} className="verified" aria-label="Verified account" />}
    </span>
  );
}

export function LevelChip({ level, tone = 'light' }) {
  return (
    <span className={cx('level-chip', `level-${tone}`)}>
      <Sparkles size={12} />
      {level.name}
    </span>
  );
}

export function DiffPill({ difficulty }) {
  return <span className={cx('diff', `diff-${difficulty.toLowerCase()}`)}>{difficulty}</span>;
}

export function EmptyState({ icon: Icon, title, body, action }) {
  return (
    <div className="empty-state">
      {Icon && (
        <span className="empty-icon">
          <Icon size={22} />
        </span>
      )}
      <h3>{title}</h3>
      {body && <p>{body}</p>}
      {action}
    </div>
  );
}

export function Spinner({ label = 'Loading' }) {
  return (
    <div className="spinner-wrap" role="status">
      <Loader2 size={20} className="spin" />
      <span>{label}</span>
    </div>
  );
}

export function StatBlock({ value, label, accent }) {
  return (
    <div className="stat-block">
      <strong style={accent ? { color: accent } : undefined}>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

export function ProgressBar({ value, className = '' }) {
  return (
    <div className={cx('progress', className)} role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${Math.min(100, Math.max(0, value * 100))}%` }} />
    </div>
  );
}

export function Toasts({ toasts }) {
  if (!toasts.length) return null;
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={cx('toast', `toast-${toast.tone}`)}>
          {toast.message}
        </div>
      ))}
    </div>
  );
}

export function PointsLabel({ value }) {
  return <span className="points-label">{formatNumber(value)} pts</span>;
}
