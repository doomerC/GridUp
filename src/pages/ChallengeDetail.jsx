import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Lightbulb,
  Loader2,
  MessageCircle,
  Network,
  Play,
  Refrigerator,
  Search,
  Share2,
  ShieldCheck,
  Sun,
  Swords,
  Trophy,
  Upload,
  Users,
  Video,
  WashingMachine,
  X,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import {
  challenges,
  challengeById,
  categoryMeta,
} from '../data/challenges';
import { videosById } from '../data/videos';
import { getUser } from '../data/users';
import { uploadMedia, isSupabaseConfigured } from '../lib/supabase';
import { Avatar, DiffPill, EmptyState } from '../components/ui';
import VideoModal from '../components/VideoModal';
import ChallengeCard from '../components/ChallengeCard';
import { cx } from '../lib/utils';

const ICONS = {
  Search,
  Lightbulb,
  WashingMachine,
  Refrigerator,
  Activity,
  Clock,
  Network,
  Sun,
  Video,
  BookOpen,
  Swords,
  CalendarCheck,
  MessageCircle,
  Users,
};

const PROOF_LABEL = {
  photo: 'Photo proof',
  video: 'Video proof',
  either: 'Photo, video or note',
  none: 'No proof needed',
};

export default function ChallengeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const outlet = useOutletContext();
  const { completed, session, toast, share } = useApp();
  const [completeOpen, setCompleteOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  const challenge = challengeById(id);
  const done = challenge ? completed.includes(challenge.id) : false;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!challenge) {
    return (
      <div className="page">
        <EmptyState
          icon={Trophy}
          title="Challenge not found"
          body="That challenge does not exist. Browse the full list to find one that fits."
          action={
            <Link to="/challenges" className="btn btn-primary">
              All challenges
            </Link>
          }
        />
      </div>
    );
  }

  const meta = categoryMeta[challenge.category];
  const Icon = ICONS[challenge.icon] || Trophy;
  const vlog = challenge.videoId ? videosById[challenge.videoId] : null;
  const related = challenges
    .filter((item) => item.category === challenge.category && item.id !== challenge.id)
    .slice(0, 2);

  const handleShare = () => {
    share({
      title: challenge.title,
      text: challenge.summary,
      url: `${window.location.origin}/challenges/${challenge.id}`,
    });
  };

  return (
    <div className="page challenge-detail">
      <button type="button" className="back-link" onClick={() => navigate('/challenges')}>
        <ArrowLeft size={16} /> All challenges
      </button>

      <header className="cd-hero" style={{ background: `linear-gradient(135deg, ${meta.color} 0%, #123D35 100%)` }}>
        <div className="cd-hero-main">
          <div className="cd-hero-chips">
            <span className="hero-chip">{challenge.category}</span>
            <span className="hero-chip ghost">{challenge.difficulty}</span>
          </div>
          <h1>{challenge.title}</h1>
          <p>{challenge.summary}</p>
          <div className="cd-hero-meta">
            <span>
              <Trophy size={15} /> {challenge.points} points
            </span>
            <span>
              <Clock size={15} /> {challenge.minutes}
            </span>
            <span>
              <CheckCircle2 size={15} /> {PROOF_LABEL[challenge.proof]}
            </span>
          </div>
        </div>
        <div className="cd-hero-art" aria-hidden="true">
          <Icon size={64} strokeWidth={1.2} />
          <span>{challenge.number}</span>
        </div>
      </header>

      {done && (
        <div className="completed-banner">
          <span className="completed-icon">
            <Check size={18} />
          </span>
          <div>
            <strong>You completed this challenge.</strong>
            <p>+{challenge.points} points are already in your balance. Keep the habit going.</p>
          </div>
          <button type="button" className="btn btn-lime small" onClick={() => outlet?.openCreate?.()}>
            Share your story
          </button>
        </div>
      )}

      <div className="cd-layout">
        <div className="cd-content">
          <section className="cd-block">
            <span className="cd-kicker">Learning objective</span>
            <p className="cd-lead">{challenge.objective}</p>
          </section>

          <section className="cd-block">
            <span className="cd-kicker">Why it matters</span>
            <p>{challenge.why}</p>
          </section>

          <section className="cd-block">
            <span className="cd-kicker">Step by step</span>
            <ol className="cd-steps">
              {challenge.steps.map((step, index) => (
                <li key={step}>
                  <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="cd-block">
            <span className="cd-kicker">Completion criteria</span>
            <ul className="criteria-list">
              {challenge.criteria.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <div className="cd-edu-grid">
            <section className="cd-fact">
              <span className="cd-square-icon">
                <Lightbulb size={18} />
              </span>
              <h3>Did you know?</h3>
              <p>{challenge.fact}</p>
            </section>
            <section className="cd-concept">
              <span className="cd-square-icon">
                <Network size={18} />
              </span>
              <h3>Smart-grid concept</h3>
              <p>{challenge.concept}</p>
            </section>
          </div>

          <section className="cd-safety">
            <ShieldCheck size={20} />
            <div>
              <h3>Safety first</h3>
              <p>{challenge.safety}</p>
            </div>
          </section>
        </div>

        <aside className="cd-side">
          <div className="cd-action-card">
            <div className="cd-points">
              <span>Reward</span>
              <strong>+{challenge.points}</strong>
              <em>points</em>
            </div>
            <dl className="cd-facts">
              <div>
                <dt>Difficulty</dt>
                <dd>
                  <DiffPill difficulty={challenge.difficulty} />
                </dd>
              </div>
              <div>
                <dt>Time needed</dt>
                <dd>{challenge.minutes}</dd>
              </div>
              <div>
                <dt>Proof</dt>
                <dd>{PROOF_LABEL[challenge.proof]}</dd>
              </div>
              <div>
                <dt>Challenge</dt>
                <dd>{challenge.number} / 14</dd>
              </div>
            </dl>
            {done ? (
              <button type="button" className="btn btn-done full" disabled>
                <Check size={17} /> Completed
              </button>
            ) : (
              <button type="button" className="btn btn-primary full" onClick={() => setCompleteOpen(true)}>
                Mark as complete
              </button>
            )}
            <button type="button" className="btn btn-ghost full" onClick={handleShare}>
              <Share2 size={15} /> Share challenge
            </button>
            <p className="cd-fineprint">
              Points are awarded once per challenge. There is no timer and no penalty for taking
              your time.
            </p>
          </div>

          {vlog && (
            <div className="cd-vlog">
              <span className="cd-kicker">Watch someone do it</span>
              <button type="button" className="cd-vlog-thumb" onClick={() => setActiveVideo(vlog)}>
                <img src={vlog.poster} alt="" loading="lazy" />
                <span className="play-badge">
                  <Play size={20} fill="currentColor" />
                </span>
                <span className="cd-vlog-meta">
                  <Avatar user={getUser(vlog.creatorId)} size={26} />
                  {vlog.duration}
                </span>
              </button>
              <p>{vlog.title}</p>
            </div>
          )}

          {related.length > 0 && (
            <div className="cd-related">
              <span className="cd-kicker">Next in {challenge.category}</span>
              {related.map((item) => (
                <ChallengeCard key={item.id} challenge={item} completed={completed.includes(item.id)} compact />
              ))}
            </div>
          )}
        </aside>
      </div>

      {completeOpen && (
        <CompleteModal
          challenge={challenge}
          session={session}
          onClose={() => setCompleteOpen(false)}
          onDone={() => {
            setCompleteOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}
    </div>
  );
}

function CompleteModal({ challenge, session, onClose, onDone }) {
  const { completeChallenge, toast } = useApp();
  const [caption, setCaption] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [shareToFeed, setShareToFeed] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape' && !busy) onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, busy]);

  useEffect(() => {
    if (!file) {
      setPreview('');
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    let proofUrl = '';
    let mediaType = null;
    try {
      if (file) {
        mediaType = file.type.startsWith('video/') ? 'video' : 'image';
        if (isSupabaseConfigured && session?.user) {
          proofUrl = await uploadMedia(file, session.user.id);
        } else {
          proofUrl = URL.createObjectURL(file);
        }
      }
      const result = completeChallenge(challenge.id, {
        caption,
        proofUrl,
        shareToFeed,
        mediaType,
      });
      if (result.ok) {
        onDone();
      } else {
        setBusy(false);
      }
    } catch (err) {
      console.warn('[GridUp] Proof upload failed', err);
      toast('Proof upload failed. You can still complete the challenge without a file.', 'error');
      setBusy(false);
    }
  };

  const starter = `I did the ${challenge.title} challenge. What I learned: …`;

  return (
    <div className="modal-backdrop" onClick={() => !busy && onClose()} role="dialog" aria-modal="true">
      <form className="complete-modal" onClick={(event) => event.stopPropagation()} onSubmit={submit}>
        <header className="complete-head">
          <span className="complete-icon">
            <Trophy size={22} />
          </span>
          <div>
            <h2>Complete “{challenge.title}”</h2>
            <p>
              +{challenge.points} points · {challenge.minutes} · {PROOF_LABEL[challenge.proof]}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close" disabled={busy}>
            <X size={19} />
          </button>
        </header>

        <div className="complete-body">
          <p className="complete-note">
            Proof is optional, but a caption helps the community learn from what you did. Do not
            claim a specific saving unless you measured it.
          </p>

          <label className="field">
            <span>What did you do, and what surprised you?</span>
            <textarea
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              rows={4}
              placeholder={starter}
              maxLength={500}
            />
          </label>

          <div className="complete-proof">
            <label className="proof-upload">
              <Upload size={16} />
              {file ? file.name : 'Add photo or video proof (optional)'}
              <input
                type="file"
                accept="image/*,video/*"
                hidden
                onChange={(event) => setFile(event.target.files?.[0] || null)}
              />
            </label>
            {preview && (
              <div className="proof-preview">
                {file?.type.startsWith('video/') ? (
                  <video src={preview} muted controls playsInline />
                ) : (
                  <img src={preview} alt="Proof preview" />
                )}
                <button type="button" onClick={() => setFile(null)} aria-label="Remove proof">
                  <X size={14} />
                </button>
              </div>
            )}
          </div>

          <label className="check-row">
            <input
              type="checkbox"
              checked={shareToFeed}
              onChange={(event) => setShareToFeed(event.target.checked)}
            />
            <span>
              <strong>Share this on the feed</strong>
              <em>Publish your caption (and proof if added) as a community post.</em>
            </span>
          </label>
        </div>

        <footer className="complete-foot">
          <span className="complete-hint">Awarded once per challenge.</span>
          <div className="create-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={busy}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? <Loader2 size={16} className="spin" /> : <Check size={16} />}
              {busy ? 'Completing…' : `Complete +${challenge.points}`}
            </button>
          </div>
        </footer>
      </form>
    </div>
  );
}
