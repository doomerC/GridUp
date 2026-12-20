import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, Trophy } from 'lucide-react';
import { useApp } from '../store/AppContext';
import PostCard from '../components/PostCard';
import VideoModal from '../components/VideoModal';
import Stories from '../components/Stories';
import { EmptyState } from '../components/ui';
import { cx } from '../lib/utils';

const FILTERS = [
  { id: 'for-you', label: 'For you' },
  { id: 'following', label: 'Following' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'education', label: 'Educational tips' },
];

export default function Home() {
  const { posts, follows, authReady } = useApp();
  const [filter, setFilter] = useState('for-you');
  const [activeVideo, setActiveVideo] = useState(null);

  const visible = useMemo(() => {
    const sorted = [...posts].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    switch (filter) {
      case 'following':
        return sorted.filter(
          (post) => follows.includes(post.authorId) || post.authorId === 'u_you'
        );
      case 'challenges':
        return sorted.filter((post) => post.challengeId);
      case 'education':
        return sorted.filter(
          (post) => post.kind === 'tip' || post.authorId === 'u_gridup' || post.tags?.includes('#EnergyTip')
        );
      default:
        return sorted;
    }
  }, [posts, filter, follows]);

  return (
    <div className="page home-page">
      <header className="feed-head">
        <div>
          <h1>Home</h1>
          <p>What the GridUp community is doing today.</p>
        </div>
      </header>

      <Stories />

      <div className="feed-tabs" role="tablist" aria-label="Feed filters">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={cx('feed-tab', filter === item.id && 'active')}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {!authReady ? (
        <div className="feed">
          {[0, 1].map((n) => (
            <div className="post skeleton-card" key={n}>
              <div className="skeleton skeleton-head" />
              <div className="skeleton skeleton-media" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line short" />
            </div>
          ))}
        </div>
      ) : visible.length === 0 ? (
        <EmptyState
          icon={filter === 'following' ? Compass : Sparkles}
          title={
            filter === 'following'
              ? 'Your following feed is quiet'
              : 'Nothing here yet'
          }
          body={
            filter === 'following'
              ? 'Follow a few creators from Explore and their posts will show up here.'
              : 'Try another filter, or be the first to share something.'
          }
          action={
            <Link to="/explore" className="btn btn-primary">
              Find people to follow
            </Link>
          }
        />
      ) : (
        <div className="feed">
          {visible.map((post) => (
            <PostCard key={post.id} post={post} onOpenVideo={setActiveVideo} />
          ))}

          <div className="feed-end">
            <span className="feed-end-note">
              <Sparkles size={16} /> You’re all caught up.
            </span>
            <p>Turn one thing you just learned into a challenge.</p>
            <Link to="/challenges" className="btn btn-lime">
              <Trophy size={16} /> Browse challenges
            </Link>
          </div>
        </div>
      )}

      {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}
    </div>
  );
}
