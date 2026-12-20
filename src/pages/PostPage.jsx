import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useApp } from '../store/AppContext';
import PostCard from '../components/PostCard';
import VideoModal from '../components/VideoModal';
import { EmptyState } from '../components/ui';

export default function PostPage() {
  const { postId } = useParams();
  const { posts } = useApp();
  const navigate = useNavigate();
  const [activeVideo, setActiveVideo] = useState(null);
  const post = posts.find((item) => item.id === postId);

  if (!post) {
    return (
      <div className="page">
        <EmptyState
          icon={Compass}
          title="Post not found"
          body="This post may have been removed, or the link is from another session."
          action={
            <Link to="/" className="btn btn-primary">
              Back to feed
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="page post-page">
      <button type="button" className="back-link" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </button>
      <div className="post-page-wrap">
        <PostCard post={post} detail onOpenVideo={setActiveVideo} />
        <Link to="/" className="text-link post-page-more">
          See more from your feed
        </Link>
      </div>
      {activeVideo && <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />}
    </div>
  );
}
