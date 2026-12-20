import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Heart,
  MessageCircle,
  Play,
  Share2,
  Trophy,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { getUser } from '../data/users';
import { challengeById } from '../data/challenges';
import { videosById } from '../data/videos';
import { Avatar } from './ui';
import CommentThread from './CommentThread';
import { cx, formatCount, timeAgo } from '../lib/utils';

function resolveAuthor(post, currentUser) {
  if (post.authorId === currentUser.id) return currentUser;
  if (post.author) {
    return {
      id: post.authorId,
      name: post.author.name,
      username: post.author.username,
      initials: (post.author.name || 'GU').slice(0, 2).toUpperCase(),
      university: post.author.university,
      color: '#2A6153',
      accent: '#D6EDB4',
    };
  }
  return getUser(post.authorId);
}

export default function PostCard({ post, onOpenVideo, detail = false }) {
  const {
    currentUser,
    isLiked,
    toggleLike,
    share,
    isFollowing,
    toggleFollow,
    followerCount,
  } = useApp();
  const [commentsOpen, setCommentsOpen] = useState(detail);

  const author = resolveAuthor(post, currentUser);
  const own = post.authorId === currentUser.id;
  const liked = isLiked(post.id);
  const challenge = post.challengeId ? challengeById(post.challengeId) : null;
  const video = post.videoId ? videosById[post.videoId] : null;
  const videoSrc = post.videoUrl || video?.src;
  const poster = video?.poster || post.poster;
  const profilePath = own ? '/profile' : `/u/${author.username}`;
  const joined = isFollowing(author.id);

  const handleShare = () => {
    share({
      title: 'GridUp',
      text: post.caption?.slice(0, 120) || 'A post on GridUp',
      url: `${window.location.origin}/post/${post.id}`,
    });
  };

  const openVideo = () => {
    if (!onOpenVideo) return;
    onOpenVideo({
      id: post.videoId || post.id,
      src: videoSrc,
      poster,
      caption: post.caption,
      creatorId: post.authorId,
      creator: author,
      challengeId: post.challengeId,
      tags: post.tags,
      stats: post.stats,
      orientation: 'portrait',
      postId: post.id,
    });
  };

  return (
    <article className={cx('post', detail && 'post-detail')}>
      <header className="post-head">
        <Link to={profilePath} className="avatar-link" aria-label={`${author.name}'s profile`}>
          <Avatar user={author} size={44} />
        </Link>
        <div className="post-who">
          <div className="post-name-row">
            <Link to={profilePath} className="post-name">
              {author.username}
            </Link>
            {author.verified && <BadgeCheck size={15} className="verified" />}
          </div>
          <div className="post-sub">
            {(post.author?.university || author.university) && (
              <span>{post.author?.university || author.university}</span>
            )}
            <span className="dot">·</span>
            <span>{timeAgo(post.createdAt)}</span>
          </div>
        </div>
        {!own && author.id !== 'u_gridup' && (
          <button
            type="button"
            className={cx('btn btn-follow', joined && 'is-following')}
            onClick={() => toggleFollow(author.id)}
          >
            {joined ? 'Following' : 'Follow'}
          </button>
        )}
      </header>

      <div className={cx('post-media', `media-${post.kind}`)}>
        {post.kind === 'video' && videoSrc && !post.mediaLost && (
          <button type="button" className="video-preview" onClick={openVideo} aria-label="Play video">
            {poster ? (
              <img src={poster} alt="" loading="lazy" />
            ) : (
              <video src={videoSrc} muted playsInline preload="metadata" aria-hidden="true" />
            )}
            <span className="play-badge">
              <Play size={22} fill="currentColor" />
            </span>
            <span className="video-badge">Vlog · {video?.duration || '0:10'}</span>
            {challenge && <span className="challenge-badge">Challenge</span>}
          </button>
        )}

        {post.kind === 'photo' && post.image && !post.mediaLost && (
          <img src={post.image} alt={post.caption || 'GridUp community post'} loading="lazy" />
        )}

        {post.kind === 'tip' && (
          <div className="tip-card">
            <span className="tip-kicker">Energy tip</span>
            <h3>{post.tipTitle || 'A small win worth sharing'}</h3>
            <p>{post.tipBody || post.caption}</p>
          </div>
        )}

        {(post.mediaLost || ((post.kind === 'photo' || post.kind === 'video') && !videoSrc && !post.image)) && (
          <div className="media-lost">
            <AlertCircle size={20} />
            <p>This upload was stored for the session only.</p>
            <Link to="/vlogs" className="text-link">
              Browse the demo vlogs instead
            </Link>
          </div>
        )}

        {post.kind === 'video' && challenge && (
          <Link to={`/challenges/${challenge.id}`} className="media-challenge-link">
            <Trophy size={13} /> {challenge.title}
          </Link>
        )}
      </div>

      <div className="post-actions">
        <button
          type="button"
          className={cx('icon-btn like-btn', liked && 'active')}
          onClick={() => toggleLike(post.id)}
          aria-pressed={liked}
          aria-label={liked ? 'Unlike post' : 'Like post'}
        >
          <Heart size={23} fill={liked ? 'currentColor' : 'none'} />
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setCommentsOpen((prev) => !prev)}
          aria-expanded={commentsOpen}
          aria-label="Show comments"
        >
          <MessageCircle size={22} />
        </button>
        <button type="button" className="icon-btn" onClick={handleShare} aria-label="Share post">
          <Share2 size={21} />
        </button>
        {challenge && (
          <Link to={`/challenges/${challenge.id}`} className="challenge-chip">
            <Trophy size={13} />
            {challenge.points} pts
          </Link>
        )}
      </div>

      <div className="post-body">
        <div className="post-stats">
          <strong>{formatCount(post.stats.likes)} likes</strong>
          <span>{formatCount(post.stats.comments)} comments</span>
        </div>

        {post.caption && (post.kind !== 'tip' || post.tipBody !== post.caption) && (
          <p className="post-caption">
            <Link to={profilePath} className="caption-user">
              {author.username}
            </Link>{' '}
            {post.caption}
          </p>
        )}

        {post.tags?.length > 0 && (
          <p className="post-tags">
            {post.tags.map((tag) => (
              <Link key={tag} to={`/explore?q=${encodeURIComponent(tag.replace('#', ''))}`} className="tag-link">
                {tag}
              </Link>
            ))}
          </p>
        )}

        {challenge && (
          <Link to={`/challenges/${challenge.id}`} className="post-challenge">
            <span className="post-challenge-icon">
              <Trophy size={14} />
            </span>
            <span>
              <em>Challenge</em>
              {challenge.title}
            </span>
            <strong>+{challenge.points}</strong>
          </Link>
        )}

        {!commentsOpen && (post.stats.comments > 0) && (
          <button type="button" className="view-comments" onClick={() => setCommentsOpen(true)}>
            View all {post.stats.comments} comments
          </button>
        )}

        {commentsOpen ? (
          <CommentThread postId={post.id} />
        ) : (
          <div className="comment-preview">
            <CommentPreview postId={post.id} />
          </div>
        )}
      </div>
    </article>
  );
}

function CommentPreview({ postId }) {
  const { comments } = useApp();
  const list = comments[postId] || [];
  const latest = list[list.length - 1];
  if (!latest) return null;
  const author = getUser(latest.userId);
  return (
    <p className="preview-comment">
      <strong>{author.username}</strong> {latest.text}
    </p>
  );
}
