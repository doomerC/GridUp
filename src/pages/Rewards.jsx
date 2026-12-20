import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  BadgeCheck,
  CalendarCheck,
  Check,
  Coffee,
  Gift,
  HeartHandshake,
  Lightbulb,
  Lock,
  Megaphone,
  PlugZap,
  Sparkles,
  Sun,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { challengesById, CHALLENGE_CATEGORIES } from '../data/challenges';
import { badges, badgeStatus, levelInfo, LEVELS, pointsRules, rewards } from '../data/gamification';
import { ProgressBar } from '../components/ui';
import { cx, formatNumber } from '../lib/utils';

const BADGE_ICONS = { Zap, CalendarCheck, Sun, HeartHandshake, Trophy };
const REWARD_ICONS = { Award, Megaphone, BadgeCheck, Lightbulb, Coffee, PlugZap };
const CATEGORY_COLORS = ['#164B40', '#2F7C9B', '#C9A227', '#8A5A9B'];

export default function Rewards() {
  const { completed, currentUser, points, toast } = useApp();
  const [certOpen, setCertOpen] = useState(false);
  const level = levelInfo(points);
  const earned = badges.filter((badge) => badgeStatus(badge.id, completed));

  const categoryData = useMemo(
    () =>
      CHALLENGE_CATEGORIES.map((category, index) => {
        const sum = completed
          .map((id) => challengesById[id])
          .filter((challenge) => challenge && challenge.category === category)
          .reduce((total, challenge) => total + challenge.points, 0);
        return { category: category.replace('Smart Grid & Demand Response', 'Smart grid').replace('Renewable Energy', 'Renewable'), points: sum, fill: CATEGORY_COLORS[index] };
      }),
    [completed]
  );

  const redeem = (reward) => {
    if (reward.kind === 'demo') {
      toast('Demo reward — no partner is live yet, so no voucher can be issued.', 'muted');
      return;
    }
    if (reward.id === 'r_certificate') {
      if (points >= 600) setCertOpen(true);
      else toast('The certificate unlocks at 600 points.', 'muted');
      return;
    }
    toast('This is part of the community programme — no code needed.', 'success');
  };

  return (
    <div className="page rewards-page">
      <header className="page-head">
        <div>
          <span className="eyebrow">Gamification, kept secondary</span>
          <h1>Rewards</h1>
          <p>Points reward learning and participation — never spam, never unverified savings claims.</p>
        </div>
      </header>

      <section className="rewards-hero">
        <div className="rewards-balance">
          <span className="rh-label">Your balance</span>
          <strong>{formatNumber(points)}</strong>
          <span className="rh-points">points</span>
          <div className="rh-level">
            <span>{level.name}</span>
            {level.next ? <em>{formatNumber(level.toNext)} to {level.next}</em> : <em>Top level reached</em>}
          </div>
          <ProgressBar value={level.progress} />
        </div>
        <div className="rewards-mini">
          <div>
            <span>Badges</span>
            <strong>{earned.length}/{badges.length}</strong>
          </div>
          <div>
            <span>Challenges</span>
            <strong>{completed.length}/14</strong>
          </div>
          <div>
            <span>Streak</span>
            <strong>7 days</strong>
          </div>
        </div>
        <div className="rewards-chart">
          <span className="rh-label">Points by challenge category</span>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={categoryData} margin={{ top: 10, right: 4, left: -22, bottom: 0 }}>
              <CartesianGrid stroke="#E3EDE4" vertical={false} />
              <XAxis dataKey="category" tickLine={false} axisLine={false} tick={{ fill: '#6B7F7A', fontSize: 11 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: '#6B7F7A', fontSize: 11 }} />
              <Tooltip
                cursor={{ fill: 'rgba(22,75,64,0.05)' }}
                contentStyle={{ borderRadius: 12, border: '1px solid #E3EDE4', fontSize: 12 }}
                formatter={(value) => [`${value} pts`, 'Earned']}
              />
              <Bar dataKey="points" radius={[8, 8, 0, 0]} maxBarSize={46}>
                {categoryData.map((entry) => (
                  <Cell key={entry.category} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="level-ladder">
        <header className="section-head">
          <h2>Levels</h2>
          <span className="section-sub">Points come from completing challenges, not from posting volume.</span>
        </header>
        <div className="level-track">
          {LEVELS.map((item, index) => {
            const reached = points >= item.min;
            const current = level.index === index;
            return (
              <div className={cx('level-step', reached && 'reached', current && 'current')} key={item.name}>
                <span className="level-dot">{reached ? <Check size={14} /> : index + 1}</span>
                <strong>{item.name}</strong>
                <span>{formatNumber(item.min)}{item.next ? `–${formatNumber(item.next - 1)}` : '+'} pts</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rewards-badges">
        <header className="section-head">
          <h2>Badges</h2>
          <span className="section-sub">Earned automatically when you do the thing.</span>
        </header>
        <div className="badge-grid">
          {badges.map((badge) => {
            const unlocked = badgeStatus(badge.id, completed);
            const Icon = BADGE_ICONS[badge.icon] || Sparkles;
            return (
              <article className={cx('badge-card', !unlocked && 'locked')} key={badge.id}>
                <span
                  className="badge-icon"
                  style={{
                    background: unlocked ? badge.tint : '#EEF3EE',
                    color: unlocked ? badge.tone : '#9BAEA6',
                  }}
                >
                  {unlocked ? <Icon size={26} /> : <Lock size={22} />}
                </span>
                <div>
                  <h3>{badge.name}</h3>
                  <p>{badge.description}</p>
                  <span className={cx('badge-state', unlocked && 'earned')}>
                    {unlocked ? 'Unlocked' : 'Locked'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="reward-catalog">
        <header className="section-head">
          <h2>Rewards</h2>
          <span className="section-sub">Clearly labelled: what exists today versus what is only a demo.</span>
        </header>
        <div className="reward-grid">
          {rewards.map((reward) => {
            const Icon = REWARD_ICONS[reward.icon] || Gift;
            return (
              <article className={cx('reward-card', reward.kind === 'demo' && 'demo')} key={reward.id}>
                <div className="reward-top">
                  <span className="reward-icon">
                    <Icon size={20} />
                  </span>
                  <span className={cx('reward-kind', reward.kind)}>
                    {reward.kind === 'demo' ? 'Demo' : 'Available now'}
                  </span>
                </div>
                <h3>{reward.title}</h3>
                <p>{reward.description}</p>
                <span className="reward-note">{reward.note}</span>
                <div className="reward-foot">
                  <span>{reward.cost === 0 ? 'Included' : `${formatNumber(reward.cost)} pts`}</span>
                  <button
                    type="button"
                    className={cx('btn small', reward.kind === 'demo' ? 'btn-ghost' : 'btn-primary')}
                    onClick={() => redeem(reward)}
                  >
                    {reward.kind === 'demo' ? 'Preview only' : reward.id === 'r_certificate' ? 'View certificate' : 'Details'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        <p className="demo-disclaimer">
          <strong>Demo vs real:</strong> partner vouchers, discounts and café offers are illustrative
          only — no partner is live and no code can be issued. Certificates, badges and community
          spotlights are part of the product itself.
        </p>
      </section>

      <section className="points-rules">
        <header className="section-head">
          <h2>How points work</h2>
          <Link to="/challenges" className="text-link">
            Start earning
          </Link>
        </header>
        <div className="rules-list">
          {pointsRules.map((rule) => (
            <div className="rule-row" key={rule.label}>
              <div>
                <strong>{rule.label}</strong>
                <span>{rule.note}</span>
              </div>
              <em>{rule.value}</em>
            </div>
          ))}
        </div>
        <p className="demo-disclaimer">
          There is no unlimited farming: challenge points are awarded once per challenge, and
          sharing points are capped per day. Any mention of electricity savings is deliberately
          absent — actual savings depend on the device and usage.
        </p>
      </section>

      {certOpen && (
        <div className="modal-backdrop" onClick={() => setCertOpen(false)}>
          <div className="certificate-modal" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setCertOpen(false)} aria-label="Close certificate">
              <X size={20} />
            </button>
            <div className="certificate-print" id="certificate">
              <span className="cert-kicker">GridUp · Certificate of participation</span>
              <h2>{currentUser.name}</h2>
              <p>has reached the level of</p>
              <strong className="cert-level">{level.name}</strong>
              <p className="cert-detail">
                {completed.length} challenges completed · {earned.length} badges earned ·{' '}
                {formatNumber(points)} points
              </p>
              <span className="cert-date">
                Issued {new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
              <span className="cert-mark">
                <Zap size={18} fill="currentColor" /> GridUp
              </span>
            </div>
            <div className="cert-actions">
              <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                Print / save as PDF
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setCertOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
