import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, Crown, Minus, Sparkles, Trophy, Users } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { leaderboards } from '../data/gamification';
import { Avatar } from '../components/ui';
import { cx, formatNumber } from '../lib/utils';

const SCOPES = ['Friends', 'University', 'Weekly', 'Monthly', 'Global'];

export default function Leaderboard() {
  const { currentUser } = useApp();
  const [scope, setScope] = useState('Weekly');

  const rows = useMemo(
    () => [...leaderboards[scope]].sort((a, b) => b.points - a.points),
    [scope]
  );
  const youIndex = rows.findIndex((row) => row.isYou);
  const podium = [rows[1], rows[0], rows[2]].filter(Boolean);
  const ahead = youIndex > 0 ? rows[youIndex - 1] : null;

  return (
    <div className="page leaderboard-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Community rankings</span>
          <h1>Leaderboard</h1>
          <p>Points come from completing challenges and helping others — not from posting the most.</p>
        </div>
      </header>

      <div className="category-scroll board-tabs">
        {SCOPES.map((item) => (
          <button
            key={item}
            type="button"
            className={cx('chip', scope === item && 'active')}
            onClick={() => setScope(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <section className="podium">
        {podium.map((person) => {
          const place = rows.indexOf(person) + 1;
          return (
            <div className={cx('podium-card', `place-${place}`)} key={person.id + place}>
              {place === 1 && (
                <span className="podium-crown">
                  <Crown size={20} />
                </span>
              )}
              <span className="podium-rank">{place}</span>
              <Avatar user={person} size={place === 1 ? 72 : 58} ring={place === 1} />
              <Link to={person.isYou ? '/profile' : `/u/${person.username}`} className="podium-name">
                {person.isYou ? 'You' : person.name}
              </Link>
              <span className="podium-uni">{person.university}</span>
              <strong>{formatNumber(person.points)} pts</strong>
              <span className="podium-delta">
                {person.delta > 0 ? <ArrowUp size={12} /> : person.delta < 0 ? <ArrowDown size={12} /> : <Minus size={12} />}
                {Math.abs(person.delta) || '0'}
              </span>
            </div>
          );
        })}
      </section>

      <section className="board-card">
        <header className="board-head">
          <h2>
            <Trophy size={17} /> {scope} ranking
          </h2>
          <span className="soft-chip">
            <Users size={13} /> Demo community
          </span>
        </header>

        <div className="board-table">
          <div className="board-row board-labels">
            <span>Rank</span>
            <span>Member</span>
            <span>Points</span>
            <span>7d</span>
          </div>
          {rows.map((person, index) => (
            <div className={cx('board-row', person.isYou && 'is-you')} key={person.id + index}>
              <span className={cx('board-rank', index === 0 && 'gold')}>{index + 1}</span>
              <div className="board-user">
                <Avatar user={person} size={36} />
                <div>
                  <Link to={person.isYou ? '/profile' : `/u/${person.username}`}>
                    {person.isYou ? 'You' : person.name}
                    {person.isYou && <span className="you-tag">you</span>}
                  </Link>
                  <span>{person.university}</span>
                </div>
              </div>
              <strong>{formatNumber(person.points)}</strong>
              <span
                className={cx(
                  'delta',
                  person.delta > 0 && 'up',
                  person.delta < 0 && 'down'
                )}
              >
                {person.delta > 0 ? <ArrowUp size={12} /> : person.delta < 0 ? <ArrowDown size={12} /> : <Minus size={12} />}
                {Math.abs(person.delta) || 0}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="board-insight">
        <div className="insight-icon">
          <Sparkles size={20} />
        </div>
        <div>
          <h3>
            {youIndex >= 0 ? `You are #${youIndex + 1} in ${scope.toLowerCase()}.` : 'Join this board'}
          </h3>
          <p>
            {ahead
              ? `${ahead.name} is ${formatNumber(ahead.points - currentUser.points)} points ahead. One Advanced challenge can close that gap.`
              : 'You are leading this board. Keep doing the challenges rather than chasing the number.'}
          </p>
          <Link to="/challenges" className="btn btn-lime small">
            Find points
          </Link>
        </div>
      </section>

      <p className="board-note">
        Leaderboards refresh weekly. Weekly and monthly boards reset on Monday 00:00 UTC; the
        Friends board only includes people you follow. Rankings shown here use demo accounts.
      </p>
    </div>
  );
}
