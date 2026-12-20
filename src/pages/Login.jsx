import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Loader2,
  Lock,
  Mail,
  Play,
  Sparkles,
  Trophy,
  User,
  Video,
  Zap,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { cx } from '../lib/utils';

export default function Login() {
  const {
    authed,
    authReady,
    isSupabaseConfigured,
    login,
    register,
    loginDemo,
    toast,
  } = useApp();
  const navigate = useNavigate();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [university, setUniversity] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (authReady && authed) return <Navigate to="/" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'signin') {
        await login(email.trim(), password);
        toast('Signed in. Welcome back.', 'success');
      } else {
        const data = await register(email.trim(), password, {
          name: name.trim(),
          university: university.trim(),
          username: (email.split('@')[0] || 'member').toLowerCase(),
        });
        if (!data.session) {
          toast('Check your inbox to confirm the account, then sign in.', 'muted');
          setMode('signin');
        } else {
          toast('Account created.', 'success');
        }
      }
      navigate('/');
    } catch (err) {
      setError(err?.message || 'Something went wrong. Check your credentials and try again.');
    } finally {
      setBusy(false);
    }
  };

  const enterDemo = () => {
    loginDemo();
    toast('Demo account loaded — the feed is yours.', 'success');
    navigate('/');
  };

  return (
    <div className="login-page">
      <section className="login-brand">
        <div className="login-brand-top">
          <span className="brand light">
            <span className="brand-mark">
              <Zap size={20} fill="currentColor" />
            </span>
            <span className="brand-word">GridUp</span>
          </span>
          <span className="login-pill">
            <Sparkles size={13} /> Make smart energy a daily habit
          </span>
        </div>

        <div className="login-copy">
          <h1>
            The energy platform that feels like <span>your feed.</span>
          </h1>
          <p>
            Watch short vlogs from real students, join practical challenges, share what you
            learned, and earn points with a community that is actually doing it.
          </p>

          <div className="login-stats">
            <div>
              <strong>48K</strong>
              <span>community members</span>
            </div>
            <div>
              <strong>14</strong>
              <span>practical challenges</span>
            </div>
            <div>
              <strong>4</strong>
              <span>vlogs in the demo</span>
            </div>
          </div>

          <ul className="login-points">
            <li>
              <Video size={17} />
              <span>
                <strong>Real vlogs, not stock footage.</strong>
                Four provided GridUp clips, organised by category.
              </span>
            </li>
            <li>
              <Trophy size={17} />
              <span>
                <strong>14 challenges that teach something.</strong>
                Objective, why it matters, steps and safety notes.
              </span>
            </li>
            <li>
              <Compass size={17} />
              <span>
                <strong>Built to be explored.</strong>
                Feed, vlogs, explore, leaderboard, rewards and profile.
              </span>
            </li>
          </ul>
        </div>

        <div className="login-preview">
          <div className="preview-card big">
            <img src="/thumbs/standby-audit.jpg" alt="" />
            <span className="preview-play">
              <Play size={18} fill="currentColor" />
            </span>
            <span className="preview-caption">“7 devices were still on.”</span>
          </div>
          <div className="preview-card small">
            <img src="/thumbs/campus-battle.jpg" alt="" />
          </div>
          <div className="preview-card small">
            <img src="/images/solar-rooftop.jpg" alt="" />
          </div>
          <div className="preview-badge">
            <Sparkles size={15} /> +150 pts · Campus Energy Hero
          </div>
        </div>

        <p className="login-foot">
          Videos are the project’s own demo clips. Challenges are educational; savings depend on
          the device and usage.
        </p>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <div className="login-card-head">
            <h2>{mode === 'signin' ? 'Welcome back' : 'Join GridUp'}</h2>
            <p>
              {mode === 'signin'
                ? 'Sign in to see your feed, challenges and points.'
                : 'Create a student account and start with the daily challenge.'}
            </p>
          </div>

          <div className="login-switch">
            <button
              type="button"
              className={cx(mode === 'signin' && 'active')}
              onClick={() => {
                setMode('signin');
                setError('');
              }}
            >
              Sign in
            </button>
            <button
              type="button"
              className={cx(mode === 'signup' && 'active')}
              onClick={() => {
                setMode('signup');
                setError('');
              }}
            >
              Create account
            </button>
          </div>

          <form onSubmit={submit} className="login-form">
            {mode === 'signup' && (
              <>
                <label className="field">
                  <span>Name</span>
                  <div className="input-icon">
                    <User size={16} />
                    <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" required />
                  </div>
                </label>
                <label className="field">
                  <span>University</span>
                  <div className="input-icon">
                    <Compass size={16} />
                    <input
                      value={university}
                      onChange={(event) => setUniversity(event.target.value)}
                      placeholder="Université de Tunis El Manar"
                    />
                  </div>
                </label>
              </>
            )}
            <label className="field">
              <span>Email</span>
              <div className="input-icon">
                <Mail size={16} />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@university.edu"
                  required
                  autoComplete="email"
                />
              </div>
            </label>
            <label className="field">
              <span>Password</span>
              <div className="input-icon">
                <Lock size={16} />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 6 characters"
                  minLength={6}
                  required
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                />
              </div>
            </label>

            {!isSupabaseConfigured && (
              <p className="login-hint">
                Supabase credentials are not configured, so email sign-in is disabled. Use the demo
                account below — everything works locally.
              </p>
            )}

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-primary full" disabled={busy || !isSupabaseConfigured}>
              {busy ? <Loader2 size={16} className="spin" /> : null}
              {mode === 'signin' ? 'Sign in' : 'Create account'}
              {!busy && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="login-divider">
            <span>or</span>
          </div>

          <button type="button" className="btn btn-lime full demo-btn" onClick={enterDemo} disabled={!authReady}>
            <Zap size={17} /> Continue with the demo account
          </button>

          <p className="login-note">
            The demo account comes with posts, completed challenges, badges and points so every
            screen has something to show. Nothing is sent anywhere.
          </p>

          <div className="login-small">
            <span>GridUp · v1.0 demo</span>
            <span>Supabase ready</span>
          </div>
        </div>
      </section>
    </div>
  );
}
