import React, { useMemo, useState } from 'react';
import { CheckCircle2, Search, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { useApp } from '../store/AppContext';
import {
  CHALLENGE_CATEGORIES,
  DIFFICULTIES,
  challenges,
  categoryMeta,
} from '../data/challenges';
import ChallengeCard from '../components/ChallengeCard';
import { EmptyState, ProgressBar } from '../components/ui';
import { cx, formatNumber } from '../lib/utils';

export default function Challenges() {
  const { completed, points, currentUser } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return challenges.filter((challenge) => {
      if (category !== 'All' && challenge.category !== category) return false;
      if (difficulty !== 'All' && challenge.difficulty !== difficulty) return false;
      if (!q) return true;
      return [challenge.title, challenge.summary, challenge.category, challenge.tags?.join(' ')]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [query, category, difficulty]);

  const grouped = useMemo(() => {
    return CHALLENGE_CATEGORIES.map((cat) => ({
      category: cat,
      items: filtered.filter((challenge) => challenge.category === cat),
    })).filter((group) => group.items.length > 0);
  }, [filtered]);

  const progress = completed.length / challenges.length;

  return (
    <div className="page challenges-page">
      <header className="page-head challenges-head">
        <div>
          <span className="eyebrow">Learn by doing</span>
          <h1>Challenges</h1>
          <p>
            Fourteen practical missions about how energy actually works. Every one explains the
            why, gives you a real action, and never asks you to guess a savings number.
          </p>
        </div>
      </header>

      <section className="challenge-progress">
        <div className="cp-main">
          <div className="cp-top">
            <span className="cp-label">
              <Trophy size={15} /> Your challenge progress
            </span>
            <strong>
              {completed.length}/{challenges.length}
            </strong>
          </div>
          <ProgressBar value={progress} />
          <div className="cp-foot">
            <span>{formatNumber(currentUser.points)} points earned</span>
            <span>{challenges.length - completed.length} left to explore</span>
          </div>
        </div>
        <div className="cp-side">
          <span className="cp-badge">
            <Sparkles size={15} /> +{challenges.filter((c) => !completed.includes(c.id)).slice(0, 3).reduce((sum, c) => sum + c.points, 0)} pts available next
          </span>
          <p>Challenges are educational. Energy savings depend on the device, the household and how it is used.</p>
        </div>
      </section>

      <div className="challenge-toolbar">
        <div className="search-wrap compact">
          <Search size={17} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search challenges…"
            aria-label="Search challenges"
          />
        </div>
        <div className="select-row">
          <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)} aria-label="Filter by difficulty">
            <option value="All">All difficulties</option>
            {DIFFICULTIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="category-scroll challenge-cats">
        <button type="button" className={cx('chip', category === 'All' && 'active')} onClick={() => setCategory('All')}>
          All categories
        </button>
        {CHALLENGE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={cx('chip', category === cat && 'active')}
            onClick={() => setCategory(cat)}
            style={category === cat ? { background: categoryMeta[cat].color, borderColor: categoryMeta[cat].color } : undefined}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No challenges match"
          body="Try a different category, difficulty or search word."
          action={
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setDifficulty('All');
              }}
            >
              Clear filters
            </button>
          }
        />
      ) : category === 'All' ? (
        grouped.map((group) => (
          <section className="challenge-group" key={group.category}>
            <header className="group-head">
              <span className="group-dot" style={{ background: categoryMeta[group.category].color }} />
              <h2>{group.category}</h2>
              <span className="group-count">{group.items.length} challenges</span>
            </header>
            <div className="challenge-grid">
              {group.items.map((challenge) => (
                <ChallengeCard
                  key={challenge.id}
                  challenge={challenge}
                  completed={completed.includes(challenge.id)}
                />
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="challenge-grid wide-grid">
          {filtered.map((challenge) => (
            <ChallengeCard key={challenge.id} challenge={challenge} completed={completed.includes(challenge.id)} />
          ))}
        </div>
      )}

      <div className="challenge-note">
        <ShieldCheck size={18} />
        <div>
          <strong>Safe by design</strong>
          <p>
            No challenge asks you to switch off medical equipment, alarms or anything else that
            matters for safety. Work in your own home, at your own pace, and leave electrical
            installations to qualified people.
          </p>
        </div>
        <CheckCircle2 size={18} />
      </div>
    </div>
  );
}
