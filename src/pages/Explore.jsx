import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Heart,
  MessageCircle,
  Play,
  Search,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { videosById } from '../data/videos';
import { challengeById } from '../data/challenges';
import { users } from '../data/users';
import { Avatar, EmptyState } from '../components/ui';
import PostCard from '../components/PostCard';
import VideoModal from '../components/VideoModal';
import { cx, formatCount, formatNumber } from '../lib/utils';

const FILTERS = ['All', 'Vlogs', 'Photos', 'Challenges', 'Solar', 'Smart home', 'Campus'];

export default function Explore() {
  const { posts, currentUser, follows, toggleFollow } = useApp();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [filter, setFilter] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    setQuery(params.get('q') || '');
  }, [params]);

  const media = useMemo(
    () =>
      posts
        .filter((post) => post.image || post.videoId || post.videoUrl)
        .sort((a, b) => (b.stats?.likes || 0) - (a.stats?.likes || 0)),
    [posts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return media.filter((post) => {
      const challenge = post.challengeId ? challengeById(post.challengeId) : null;
      const haystack = [
        post.caption,
        post.tags?.join(' '),
        post.author?.username,
        post.author?.name,
        challenge?.title,
        challenge?.category,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      if (q && !haystack.includes(q)) return false;

      switch (filter) {
        case 'Vlogs':
          return post.kind === 'video';
        case 'Photos':
          return post.kind === 'photo';
        case 'Challenges':
          return Boolean(post.challengeId);
        case 'Solar':
          return /solar|sun|renewable|panel/i.test(haystack);
        case 'Smart home':
          return /smart|home|appliance|fridge|meter|device/i.test(haystack);
        case 'Campus':
          return /campus|university|battle|faculty|student/i.test(haystack);
        default:
          return true;
      }
    });
  }, [media, query, filter]);

  const creators = useMemo(
    () =>
      [...users]
        .filter((user) => user.id !== currentUser.id && user.id !== 'u_gridup')
        .sort((a, b) => b.followers - a.followers)
        .slice(0, 5),
    [currentUser.id]
  );

  const openPost = (post) => {
    if (post.kind === 'video') {
      const video = post.videoId ? videosById[post.videoId] : null;
      setActiveVideo({
        id: post.videoId || post.id,
        src: post.videoUrl || video?.src,
        poster: video?.poster || post.poster,
        caption: post.caption,
        creatorId: post.authorId,
        creator: post.author || undefined,
        challengeId: post.challengeId,
        tags: post.tags,
        stats: post.stats,
        postId: post.id,
      });
      return;
    }
    setSelectedPost(post);
  };

  return (
    <div className="page explore-page">
      <header className="page-head">
        <div>
          <h1>Explore</h1>
          <p>Vlogs, photos and campus energy ideas from the community.</p>
        </div>
        <span className="soft-chip">
          <Sparkles size={13} /> Curated demo content
        </span>
      </header>

      <div className="search-wrap">
        <Search size={18} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search challenges, creators, #hashtags…"
          aria-label="Search GridUp"
        />
        {query && (
          <button type="button" className="icon-btn" onClick={() => setQuery('')} aria-label="Clear search">
            <X size={16} />
          </button>
        )}
      </div>

      <div className="category-scroll explore-filters">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className={cx('chip', filter === item && 'active')}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No results for that search"
          body="Try a broader term, or clear the filters to see everything."
          action={
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setQuery('');
                setFilter('All');
              }}
            >
              Reset search
            </button>
          }
        />
      ) : (
        <div className="explore-grid">
          {filtered.map((post, index) => {
            const video = post.videoId ? videosById[post.videoId] : null;
            const poster = video?.poster || post.image || post.poster;
            const tall = index % 7 === 0 || index % 7 === 4;
            const wide = index % 9 === 5;
            return (
              <button
                type="button"
                key={post.id}
                className={cx('explore-tile', tall && 'tall', wide && 'wide')}
                onClick={() => openPost(post)}
                aria-label={post.caption?.slice(0, 60) || 'Open post'}
              >
                {poster ? (
                  <img src={poster} alt="" loading="lazy" />
                ) : (
                  <video src={post.videoUrl} muted playsInline preload="metadata" />
                )}
                <span className="tile-shade" />
                {post.kind === 'video' && (
                  <span className="tile-play">
                    <Play size={18} fill="currentColor" />
                  </span>
                )}
                <span className="tile-meta">
                  <span>
                    <Heart size={14} fill="currentColor" /> {formatCount(post.stats?.likes || 0)}
                  </span>
                  <span>
                    <MessageCircle size={14} /> {formatCount(post.stats?.comments || 0)}
                  </span>
                </span>
                {post.challengeId && (
                  <span className="tile-challenge">
                    <Trophy size={12} /> Challenge
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      <section className="explore-section">
        <header className="section-head">
          <h2>Popular creators</h2>
          <span className="section-sub">Follow the people who actually do the challenges.</span>
        </header>
        <div className="creator-strip">
          {creators.map((creator) => (
            <article className="creator-card" key={creator.id}>
              <Avatar user={creator} size={54} ring />
              <Link to={`/u/${creator.username}`} className="creator-name">
                {creator.name}
              </Link>
              <span className="creator-sub">@{creator.username}</span>
              <p>{creator.bio}</p>
              <div className="creator-stats">
                <span>{formatCount(creator.followers)} followers</span>
                <span>{formatNumber(creator.points)} pts</span>
              </div>
              <button
                type="button"
                className={cx('btn small', follows.includes(creator.id) ? 'btn-ghost' : 'btn-primary')}
                onClick={() => toggleFollow(creator.id)}
              >
                {follows.includes(creator.id) ? 'Following' : 'Follow'}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="explore-section">
        <header className="section-head">
          <h2>University competitions</h2>
          <span className="section-sub">Team missions with a deadline and a leaderboard.</span>
        </header>
        <div className="campus-grid">
          {[
            {
              title: 'University Energy Battle',
              school: 'Seville · 12 teams',
              tag: 'Open this week',
              image: '/images/campus-team.jpg',
              to: '/challenges/university-energy-battle',
            },
            {
              title: 'Follow the Sun Sprint',
              school: 'Zürich · 8 teams',
              tag: 'Demo event',
              image: '/images/solar-rooftop.jpg',
              to: '/challenges/follow-the-sun',
            },
            {
              title: 'Renewable Research Relay',
              school: 'Chennai · 6 teams',
              tag: 'Starts Friday',
              image: '/images/wind.jpg',
              to: '/challenges/renewable-energy-research',
            },
          ].map((item) => (
            <Link to={item.to} className="campus-card" key={item.title}>
              <img src={item.image} alt="" loading="lazy" />
              <span className="campus-shade" />
              <div>
                <span className="campus-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.school}</p>
              </div>
              <ArrowUpRight size={18} className="campus-arrow" />
            </Link>
          ))}
        </div>
      </section>

      {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}

      {selectedPost && (
        <div className="modal-backdrop" onClick={() => setSelectedPost(null)}>
          <div className="post-modal" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelectedPost(null)} aria-label="Close post">
              <X size={20} />
            </button>
            <PostCard post={selectedPost} detail />
          </div>
        </div>
      )}
    </div>
  );
}
