import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  MessageCircle,
  Play,
  Pause,
  Plus,
  Share2,
  Heart,
  Volume2,
  VolumeX,
  Trophy,
  Video as VideoIcon,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { videos, VIDEO_CATEGORIES } from '../data/videos';
import { challengeById } from '../data/challenges';
import { getUser } from '../data/users';
import { Avatar, EmptyState } from '../components/ui';
import CommentThread from '../components/CommentThread';
import { cx, formatCount } from '../lib/utils';

function challengeVideosFromPosts(posts) {
  return posts
    .filter((post) => post.videoUrl && !post.mediaLost)
    .map((post) => {
      const challenge = post.challengeId ? challengeById(post.challengeId) : null;
      const categoryMap = {
        'Energy Efficiency': 'Energy Saving',
        'Smart Grid & Demand Response': 'Green Technology',
        'Renewable Energy': 'Solar Energy',
        Community: 'University Challenges',
      };
      return {
        id: `local_${post.id}`,
        src: post.videoUrl,
        poster: null,
        caption: post.caption,
        creatorId: post.authorId,
        challengeId: post.challengeId,
        tags: post.tags,
        stats: post.stats,
        category: challenge ? categoryMap[challenge.category] : 'Daily Habits',
        categories: challenge ? [categoryMap[challenge.category]] : ['Daily Habits'],
        duration: '0:10',
        local: true,
        postId: post.id,
      };
    });
}

export default function Vlogs() {
  const { posts, currentUser, completed, toggleVideoLike, isVideoLiked, share } = useApp();
  const [params] = useSearchParams();
  const [category, setCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [commentVideo, setCommentVideo] = useState(null);
  const feedRef = useRef(null);

  const allVideos = useMemo(() => [...challengeVideosFromPosts(posts), ...videos], [posts]);

  const filtered = useMemo(
    () =>
      category === 'All'
        ? allVideos
        : allVideos.filter((video) => (video.categories || [video.category]).includes(category)),
    [allVideos, category]
  );

  useEffect(() => {
    const targetId = params.get('v');
    if (!targetId) return;
    const index = allVideos.findIndex((video) => video.id === targetId || video.id === `local_${targetId}`);
    if (index >= 0) {
      setActiveIndex(index);
      const node = feedRef.current?.querySelector(`[data-index="${index}"]`);
      node?.scrollIntoView({ block: 'start' });
    }
  }, [params, allVideos]);

  useEffect(() => {
    setActiveIndex(0);
    feedRef.current?.scrollTo({ top: 0 });
  }, [category]);

  useEffect(() => {
    const root = feedRef.current;
    if (!root) return undefined;
    const slides = Array.from(root.querySelectorAll('.vlog-slide'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          const videoEl = entry.target.querySelector('video');
          if (entry.isIntersecting && entry.intersectionRatio > 0.55) {
            setActiveIndex(index);
            setPaused(false);
            videoEl?.play?.().catch(() => {});
          } else {
            videoEl?.pause?.();
          }
        });
      },
      { root, threshold: [0.55, 0.85] }
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [filtered]);

  useEffect(() => {
    const root = feedRef.current;
    if (!root) return;
    root.querySelectorAll('video').forEach((el) => {
      el.muted = muted;
    });
  }, [muted]);

  const activeVideo = filtered[activeIndex];
  const activePost = activeVideo
    ? posts.find((post) => post.videoId === activeVideo.id || post.id === activeVideo.postId)
    : null;
  const commentKey = activePost?.id || (activeVideo ? `video_${activeVideo.id}` : 'video');

  const togglePlay = (event) => {
    const videoEl = event.currentTarget.parentElement.querySelector('video');
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
      setPaused(false);
    } else {
      videoEl.pause();
      setPaused(true);
    }
  };

  return (
    <div className="vlogs-page">
      <div className="vlogs-top">
        <div className="vlogs-title">
          <Link to="/" className="icon-btn back-btn" aria-label="Back to feed">
            <ArrowLeft size={19} />
          </Link>
          <div>
            <h1>Vlogs</h1>
            <p>Short, honest energy stories from the community.</p>
          </div>
        </div>
        <div className="category-scroll">
          <button
            type="button"
            className={cx('chip', category === 'All' && 'active')}
            onClick={() => setCategory('All')}
          >
            All
          </button>
          {VIDEO_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={cx('chip', category === cat && 'active')}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="vlogs-empty">
          <EmptyState
            icon={VideoIcon}
            title={`No ${category} vlogs yet`}
            body="The provided demo clips live in the other categories. Be the first to post one here."
            action={
              <Link to="/challenges" className="btn btn-primary">
                <Trophy size={16} /> Start a challenge to film
              </Link>
            }
          />
        </div>
      ) : (
        <div className="vlog-feed" ref={feedRef}>
          {filtered.map((video, index) => {
            const creator =
              video.creator || (video.creatorId === currentUser.id ? currentUser : getUser(video.creatorId));
            const challenge = video.challengeId ? challengeById(video.challengeId) : null;
            const liked = isVideoLiked(video.id);
            const isActive = index === activeIndex;
            const linkedPost = posts.find((post) => post.videoId === video.id || post.id === video.postId);
            const commentTotal = linkedPost?.stats?.comments || video.stats?.comments || 0;
            return (
              <section
                className="vlog-slide"
                key={video.id}
                data-index={index}
                aria-label={video.caption.slice(0, 60)}
                style={video.poster ? { '--vlog-poster': `url(${video.poster})` } : undefined}
              >
                <div className="vlog-video-wrap">
                  <video
                    src={video.src}
                    poster={video.poster || undefined}
                    muted={muted}
                    loop
                    playsInline
                    preload={isActive ? 'auto' : 'metadata'}
                    onClick={(event) => {
                      const el = event.currentTarget;
                      if (el.paused) {
                        el.play().catch(() => {});
                        setPaused(false);
                      } else {
                        el.pause();
                        setPaused(true);
                      }
                    }}
                  />

                  {isActive && paused && (
                    <button type="button" className="vlog-pause" onClick={togglePlay} aria-label="Play video">
                      <Play size={34} fill="currentColor" />
                    </button>
                  )}

                  <div className="vlog-gradient" />

                  <div className="vlog-actions">
                    <button
                      type="button"
                      className="vlog-action"
                      onClick={() => setMuted((prev) => !prev)}
                      aria-label={muted ? 'Unmute' : 'Mute'}
                    >
                      <span className="vlog-action-icon">{muted ? <VolumeX size={20} /> : <Volume2 size={20} />}</span>
                      <span>{muted ? 'Sound off' : 'Sound on'}</span>
                    </button>

                    <button
                      type="button"
                      className={cx('vlog-action', liked && 'liked')}
                      onClick={() => toggleVideoLike(video.id)}
                      aria-pressed={liked}
                    >
                      <span className="vlog-action-icon">
                        <Heart size={23} fill={liked ? 'currentColor' : 'none'} />
                      </span>
                      <span>{formatCount((video.stats?.likes || 0) + (liked ? 1 : 0))}</span>
                    </button>

                    <button type="button" className="vlog-action" onClick={() => setCommentVideo(video)}>
                      <span className="vlog-action-icon">
                        <MessageCircle size={23} />
                      </span>
                      <span>{formatCount(commentTotal)}</span>
                    </button>

                    <button
                      type="button"
                      className="vlog-action"
                      onClick={() =>
                        share({
                          title: video.caption?.slice(0, 60),
                          text: video.caption,
                          url: `${window.location.origin}/vlogs?v=${video.id}`,
                        })
                      }
                    >
                      <span className="vlog-action-icon">
                        <Share2 size={21} />
                      </span>
                      <span>Share</span>
                    </button>

                    <Link to={creator.id === currentUser.id ? '/profile' : `/u/${creator.username}`} className="vlog-avatar">
                      <Avatar user={creator} size={42} />
                      <span className="vlog-avatar-plus">
                        <Plus size={12} />
                      </span>
                    </Link>
                  </div>

                  <div className="vlog-info">
                    <Link
                      to={creator.id === currentUser.id ? '/profile' : `/u/${creator.username}`}
                      className="vlog-user"
                    >
                      @{creator.username}
                    </Link>
                    <p className="vlog-caption">{video.caption}</p>
                    {video.tags?.length > 0 && (
                      <p className="vlog-tags">{video.tags.join('  ')}</p>
                    )}
                    {challenge && (
                      <Link to={`/challenges/${challenge.id}`} className="vlog-challenge">
                        <Trophy size={14} />
                        {challenge.title}
                        <strong>
                          {completed.includes(challenge.id) ? 'Completed' : `+${challenge.points} pts`}
                        </strong>
                      </Link>
                    )}
                    <span className="vlog-category">{video.category}</span>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {filtered.length > 0 && (
        <div className="vlog-dots" aria-hidden="true">
          {filtered.map((video, index) => (
            <span key={video.id} className={index === activeIndex ? 'on' : ''} />
          ))}
        </div>
      )}

      {commentVideo && (
        <div className="sheet-backdrop" onClick={() => setCommentVideo(null)}>
          <div className="comment-sheet" onClick={(event) => event.stopPropagation()}>
            <header className="sheet-head">
              <h2>Comments</h2>
              <button type="button" className="icon-btn" onClick={() => setCommentVideo(null)} aria-label="Close comments">
                ✕
              </button>
            </header>
            <p className="sheet-sub">
              {commentVideo.caption?.slice(0, 100)}
              {commentVideo.caption?.length > 100 ? '…' : ''}
            </p>
            <div className="sheet-body">
              <CommentThread postId={commentKey} />
            </div>
            <div className="sheet-foot">
              <button type="button" className="btn btn-lime full" onClick={() => setCommentVideo(null)}>
                Back to the vlog
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
