import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { getUser } from '../data/users';
import { Avatar } from './ui';
import { timeAgo, formatCount } from '../lib/utils';

export default function CommentThread({ postId, compact = false }) {
  const { comments, addComment, currentUser } = useApp();
  const [draft, setDraft] = useState('');
  const list = comments[postId] || [];

  const submit = (event) => {
    event.preventDefault();
    if (!draft.trim()) return;
    addComment(postId, draft);
    setDraft('');
  };

  return (
    <div className={compact ? 'comment-thread compact' : 'comment-thread'}>
      {list.length === 0 ? (
        <p className="comment-empty">No comments yet — be the first to reply.</p>
      ) : (
        <ul className="comment-list">
          {list.map((comment) => {
            const author = comment.userId === currentUser.id ? currentUser : getUser(comment.userId);
            return (
              <li key={comment.id} className="comment">
                <Avatar user={author} size={30} />
                <div className="comment-main">
                  <div className="comment-meta">
                    <strong>{author.username}</strong>
                    <span>{timeAgo(comment.createdAt)}</span>
                  </div>
                  <p>{comment.text}</p>
                  {comment.likes > 0 && <span className="comment-likes">{formatCount(comment.likes)} likes</span>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <form className="comment-form" onSubmit={submit}>
        <Avatar user={currentUser} size={30} />
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a comment…"
          aria-label="Add a comment"
          maxLength={280}
        />
        <button type="submit" className="btn-send" disabled={!draft.trim()} aria-label="Post comment">
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
