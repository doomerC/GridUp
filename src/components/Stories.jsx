import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Plus, Trophy, X } from 'lucide-react';
import { stories as seedStories } from '../data/posts';
import { getUser } from '../data/users';
import { challengeById } from '../data/challenges';
import { useApp } from '../store/AppContext';
import { Avatar } from './ui';
import { cx } from '../lib/utils';

export default function Stories() {
  const { currentUser, completed } = useApp();
  const [openIndex, setOpenIndex] = useState(null);
  const [seen, setSeen] = useState([]);

  const list = useMemo(() => seedStories, []);

  const open = (index) => {
    setOpenIndex(index);
    setSeen((prev) => (prev.includes(list[index].id) ? prev : [...prev, list[index].id]));
  };

  const close = () => setOpenIndex(null);

  return (
    <>
      <section className="stories" aria-label="Recent energy activity">
        <div className="stories-track">
          <button type="button" className="story-item story-add" onClick={() => open(0)}>
            <span className="story-ring add-ring">
              <span className="story-add-inner">
                <Plus size={18} />
              </span>
            </span>
            <span className="story-label">Your story</span>
          </button>
          {list.map((story, index) => {
            const user = story.userId === currentUser.id ? currentUser : getUser(story.userId);
            return (
              <button
                type="button"
                className={cx('story-item', seen.includes(story.id) && 'seen')}
                key={story.id}
                onClick={() => open(index)}
              >
                <span className="story-ring">
                  <span className="story-image">
                    <img src={story.image} alt="" loading="lazy" />
                  </span>
                </span>
                <span className="story-label">{user.username}</span>
              </button>
            );
          })}
        </div>
      </section>

      {openIndex !== null && (
        <StoryViewer
          stories={list}
          index={openIndex}
          onIndex={(next) => {
            const clamped = (next + list.length) % list.length;
            setOpenIndex(clamped);
            setSeen((prev) => (prev.includes(list[clamped].id) ? prev : [...prev, list[clamped].id]));
          }}
          onClose={close}
          completed={completed}
        />
      )}
    </>
  );
}

function StoryViewer({ stories, index, onIndex, onClose, completed }) {
  const story = stories[index];
  const user = getUser(story.userId);
  const challenge = story.challengeId ? challengeById(story.challengeId) : null;

  useEffect(() => {
    const timer = setTimeout(() => onIndex(index + 1), 6000);
    return () => clearTimeout(timer);
  }, [index, onIndex]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onIndex(index + 1);
      if (event.key === 'ArrowLeft') onIndex(index - 1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, onIndex, onClose]);

  return (
    <div className="story-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Story viewer">
      <div className="story-viewer" onClick={(event) => event.stopPropagation()}>
        <div className="story-progress">
          {stories.map((item, i) => (
            <span key={item.id} className={cx('story-progress-bar', i < index && 'done')}>
              {i === index && <em />}
            </span>
          ))}
        </div>

        <header className="story-header">
          <Avatar user={user} size={34} />
          <div>
            <strong>{user.username}</strong>
            <span>{story.label}</span>
          </div>
          <button type="button" className="icon-btn light" onClick={onClose} aria-label="Close story">
            <X size={18} />
          </button>
        </header>

        <img className="story-photo" src={story.image} alt="" />

        <div className="story-overlay">
          <p>{story.caption}</p>
          {challenge && (
            <Link to={`/challenges/${challenge.id}`} className="story-challenge" onClick={onClose}>
              <Trophy size={14} />
              {challenge.title}
              {completed.includes(challenge.id) ? ' · completed' : ` · +${challenge.points} pts`}
            </Link>
          )}
        </div>

        <button type="button" className="story-nav prev" onClick={() => onIndex(index - 1)} aria-label="Previous story">
          <ChevronLeft size={22} />
        </button>
        <button type="button" className="story-nav next" onClick={() => onIndex(index + 1)} aria-label="Next story">
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}
