import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Clock, Trophy } from 'lucide-react';
import { DiffPill } from './ui';
import { categoryMeta } from '../data/challenges';
import { cx } from '../lib/utils';

export default function ChallengeCard({ challenge, completed, compact = false }) {
  const meta = categoryMeta[challenge.category] || { color: '#164B40', tint: '#E7F2E8' };
  return (
    <Link
      to={`/challenges/${challenge.id}`}
      className={cx('challenge-card', completed && 'is-complete', compact && 'compact')}
    >
      <div className="challenge-card-top">
        <span className="category-chip" style={{ background: meta.tint, color: meta.color }}>
          {challenge.category}
        </span>
        {completed ? (
          <span className="done-pill">
            <Check size={12} /> Done
          </span>
        ) : (
          <DiffPill difficulty={challenge.difficulty} />
        )}
      </div>

      <h3>
        <span className="challenge-number">{challenge.number}</span>
        {challenge.title}
      </h3>
      <p className="challenge-summary">{challenge.summary}</p>

      <div className="challenge-card-foot">
        <span className="meta-item">
          <Trophy size={14} /> {challenge.points} pts
        </span>
        <span className="meta-item">
          <Clock size={14} /> {challenge.minutes}
        </span>
        <span className="challenge-open">
          {completed ? 'Review' : 'Start'} <ArrowUpRight size={14} />
        </span>
      </div>
    </Link>
  );
}
