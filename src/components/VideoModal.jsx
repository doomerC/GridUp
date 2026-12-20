import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Heart,
  MessageCircle,
  Share2,
  Volume2,
  VolumeX,
  X,
  Trophy,
  Play,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { getUser } from '../data/users';
import { challengeById } from '../data/challenges';
import { Avatar } from './ui';
import CommentThread from './CommentThread';
import { cx, formatCount } from '../lib/utils';

export default function VideoModal({ video, onClose }) {
  const {
    currentUser,
    isLiked,
    toggleLike,
    isVideoLiked,
    toggleVideoLike,
    isFollowing,
    toggleFollow,
    share,
    comments,
  } = useApp();
  const [muted, setMuted] = useState(true);
  const [showComments, setShowComments] = useState(false);

  const creator =
    video.creator ||
    (video.creatorId === currentUser.id ? currentUser : getUser(video.creatorId));

  const challenge = video.challengeId ? challengeById(video.challengeId) : null;
  const commentKey = video.postId || `video_${video.id}`;
  const commentCount = comments[commentKey]?.length ?? video.stats?.comments ?? 0;

  const liked = video.postId ? isLiked(video.postId) : isVideoLiked(video.id);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  const handleLike = () => {
    if (video.postId) toggleLike(video.postId);
    else toggleVideoLike(video.id);
  };

  return (
    <div className="modal-backdrop video-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Video player">
      <div className="video-modal" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close video">
          <X size={20} />
        </button>

        <div className="video-stage">
          {video.src ? (
            <video
              key={video.src}
              src={video.src}
              poster={video.poster}
              controls
              autoPlay
              muted={muted}
              playsInline
              loop
              preload="metadata"
              className={video.orientation === 'landscape' ? 'is-landscape' : ''}
            />
          ) : (
            <div className="video-fallback">
              <Play size={28} />
              <p>This video is not available right now.</p>
            </div>
          )}
          <button
            type="button"
            className="mute-toggle"
            onClick={() => setMuted((prev) => !prev)}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
            title={muted ? 'Sound off — tap to unmute' : 'Sound on'}
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
            <span>{muted ? 'Tap for sound' : 'Sound on'}</span>
          </button>
        </div>

        <aside className="video-side">
          <header className="video-creator">
            <Link to={creator.id === currentUser.id ? '/profile' : `/u/${creator.username}`} onClick={onClose}>
              <Avatar user={creator} size={42} />
            </Link>
            <div>
              <Link
                to={creator.id === currentUser.id ? '/profile' : `/u/${creator.username}`}
                className="video-creator-name"
                onClick={onClose}
              >
                {creator.name}
                {creator.verified && <BadgeCheck size={14} className="verified" />}
              </Link>
              <span className="video-creator-sub">@{creator.username}</span>
            </div>
            {creator.id !== currentUser.id && (
              <button
                type="button"
                className={cx('btn btn-follow small', isFollowing(creator.id) && 'is-following')}
                onClick={() => toggleFollow(creator.id)}
              >
                {isFollowing(creator.id) ? 'Following' : 'Follow'}
              </button>
            )}
          </header>

          <div className="video-caption">
            <p>{video.caption}</p>
            {video.tags?.length > 0 && (
              <p className="post-tags">
                {video.tags.map((tag) => (
                  <Link key={tag} to={`/explore?q=${encodeURIComponent(tag.replace('#', ''))}`} className="tag-link" onClick={onClose}>
                    {tag}
                  </Link>
                ))}
              </p>
            )}
          </div>

          {challenge && (
            <Link to={`/challenges/${challenge.id}`} className="video-challenge" onClick={onClose}>
              <span className="video-challenge-icon">
                <Trophy size={16} />
              </span>
              <span>
                <em>Challenge</em>
                {challenge.title}
              </span>
              <strong>+{challenge.points}</strong>
            </Link>
          )}

          <div className="video-actions">
            <button type="button" className={cx('icon-btn like-btn', liked && 'active')} onClick={handleLike} aria-pressed={liked}>
              <Heart size={22} fill={liked ? 'currentColor' : 'none'} />
              <span>{formatCount((video.stats?.likes || 0) + (liked && !video.postId ? 1 : 0))}</span>
            </button>
            <button type="button" className={cx('icon-btn', showComments && 'active')} onClick={() => setShowComments((prev) => !prev)}>
              <MessageCircle size={21} />
              <span>{formatCount(commentCount)}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() =>
                share({
                  title: video.title || 'GridUp vlog',
                  text: video.caption,
                  url: `${window.location.origin}/vlogs?v=${video.id}`,
                })
              }
            >
              <Share2 size={20} />
              <span>Share</span>
            </button>
          </div>

          {showComments && (
            <div className="video-comments">
              <CommentThread postId={commentKey} compact />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
