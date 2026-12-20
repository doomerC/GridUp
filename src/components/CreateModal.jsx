import React, { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Loader2, Type, Upload, Video, X } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { challenges } from '../data/challenges';
import { Avatar } from './ui';
import { cx } from '../lib/utils';

const MODES = [
  { id: 'photo', label: 'Photo', icon: ImageIcon },
  { id: 'video', label: 'Vlog', icon: Video },
  { id: 'tip', label: 'Text tip', icon: Type },
];

export default function CreateModal({ onClose }) {
  const { currentUser, createPost, isSupabaseConfigured, toast } = useApp();
  const [mode, setMode] = useState('photo');
  const [caption, setCaption] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [challengeId, setChallengeId] = useState('');
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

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

  const accept = mode === 'video' ? 'video/*' : 'image/*';

  const pickFile = (nextFile) => {
    if (!nextFile) return;
    const isVideo = nextFile.type.startsWith('video/');
    const isImage = nextFile.type.startsWith('image/');
    if (mode === 'photo' && !isImage) {
      toast('That is a video — switch to the Vlog tab to post it.', 'error');
      return;
    }
    if (mode === 'video' && !isVideo) {
      toast('That is an image — switch to the Photo tab to post it.', 'error');
      return;
    }
    if (nextFile.size > 80 * 1024 * 1024) {
      toast('That file is over 80 MB. Try a shorter clip.', 'error');
      return;
    }
    setFile(nextFile);
  };

  const switchMode = (next) => {
    setMode(next);
    if (next === 'tip') setFile(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;
    if (mode !== 'tip' && !file) {
      toast('Choose a photo or video first.', 'error');
      return;
    }
    if (!caption.trim()) {
      toast('Add a caption — what did you learn?', 'error');
      return;
    }
    setBusy(true);
    try {
      const challenge = challenges.find((c) => c.id === challengeId);
      await createPost({
        caption: caption.trim(),
        file,
        mediaType: mode === 'tip' ? 'text' : mode === 'video' ? 'video' : 'image',
        challengeId: challengeId || null,
        tags: challenge ? [`#${challenge.title.replace(/[^A-Za-z0-9]/g, '')}`] : [],
      });
      onClose();
    } catch (err) {
      console.error('[GridUp] Could not publish post', err);
      toast('Could not publish that post. Please try again.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={() => !busy && onClose()} role="dialog" aria-modal="true" aria-label="Create a post">
      <form className="create-modal" onClick={(event) => event.stopPropagation()} onSubmit={submit}>
        <header className="create-head">
          <div>
            <h2>Share something useful</h2>
            <p>A small win, a question, or your challenge proof.</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close" disabled={busy}>
            <X size={20} />
          </button>
        </header>

        <div className="create-tabs" role="tablist">
          {MODES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              className={cx('create-tab', mode === id && 'active')}
              onClick={() => switchMode(id)}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        <div className="create-body">
          <div className="create-author">
            <Avatar user={currentUser} size={38} />
            <div>
              <strong>{currentUser.username}</strong>
              <span>{currentUser.university}</span>
            </div>
          </div>

          <textarea
            className="create-caption"
            placeholder={
              mode === 'tip'
                ? 'Share one thing you learned about energy…'
                : 'What did you do, and what surprised you?'
            }
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
            rows={4}
            maxLength={600}
            autoFocus
          />

          {mode !== 'tip' && (
            <div
              className={cx('drop-zone', dragging && 'dragging', preview && 'has-preview')}
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                pickFile(event.dataTransfer.files?.[0]);
              }}
              onClick={() => inputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click();
              }}
            >
              {preview ? (
                <>
                  {mode === 'video' ? (
                    <video src={preview} controls muted playsInline className="create-preview" />
                  ) : (
                    <img src={preview} alt="Selected upload preview" className="create-preview" />
                  )}
                  <button
                    type="button"
                    className="remove-file"
                    onClick={(event) => {
                      event.stopPropagation();
                      setFile(null);
                    }}
                  >
                    <X size={14} /> Remove
                  </button>
                </>
              ) : (
                <>
                  <span className="drop-icon">
                    <Upload size={20} />
                  </span>
                  <strong>{mode === 'video' ? 'Add a vertical vlog' : 'Add a photo'}</strong>
                  <span>Drag and drop, or tap to choose a file</span>
                </>
              )}
              <input
                ref={inputRef}
                type="file"
                accept={accept}
                hidden
                onChange={(event) => pickFile(event.target.files?.[0])}
              />
            </div>
          )}

          <label className="field">
            <span>Link a challenge (optional)</span>
            <select value={challengeId} onChange={(event) => setChallengeId(event.target.value)}>
              <option value="">No challenge</option>
              {challenges.map((challenge) => (
                <option key={challenge.id} value={challenge.id}>
                  {challenge.number} · {challenge.title} (+{challenge.points} pts)
                </option>
              ))}
            </select>
          </label>

          {!isSupabaseConfigured && (
            <p className="create-note">
              Demo mode: your photo or video is previewed locally. Configure Supabase Storage to keep
              uploads across reloads — the rest of the post still publishes to your feed.
            </p>
          )}
        </div>

        <footer className="create-foot">
          <span className="char-count">{caption.length}/600</span>
          <div className="create-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={busy}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? <Loader2 size={16} className="spin" /> : null}
              {busy ? 'Publishing…' : 'Publish'}
            </button>
          </div>
        </footer>
      </form>
    </div>
  );
}
