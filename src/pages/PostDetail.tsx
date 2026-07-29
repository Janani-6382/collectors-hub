import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Post } from '../types';
import { fetchPostById } from '../api/mockApi';
import ImageWithFallback from '../components/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { ErrorState, EmptyState } from '../components/StateViews';

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null | undefined>(undefined);
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading');
  const { likedPostIds, toggleLike, savedPostIds, toggleSave } = useApp();

  const load = () => {
    if (!id) return;
    setStatus('loading');
    fetchPostById(id)
      .then((data) => {
        setPost(data);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  };

  useEffect(load, [id]);

  if (status === 'loading') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <div className="skeleton aspect-[4/3] w-full rounded-lg mb-6" />
        <div className="skeleton h-4 w-2/3 rounded mb-3" />
        <div className="skeleton h-4 w-1/3 rounded" />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <ErrorState message="This post couldn't be loaded." onRetry={load} />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <EmptyState title="Post not found" description="This post may have been removed or the link is incorrect." action={<Link to="/feed" className="text-sm text-brass-600 dark:text-brass-300 underline">Back to Community Feed</Link>} />
      </div>
    );
  }

  const liked = likedPostIds.has(post.id);
  const saved = savedPostIds.has(post.id);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <Link to="/feed" className="text-sm text-ink-700 dark:text-ledger-200 hover:text-brass-600 dark:hover:text-brass-300 mb-4 inline-flex items-center gap-1">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
        Community Feed
      </Link>

      <div className="flex items-center gap-2.5 mb-4">
        <ImageWithFallback src={post.user.avatar} alt={post.user.name} className="w-10 h-10 rounded-full object-cover" />
        <div>
          <p className="text-sm font-medium text-ink-900 dark:text-ledger-100">{post.user.name}</p>
          <p className="text-xs text-ink-700 dark:text-ledger-200 opacity-60">{post.user.handle} · {post.category}</p>
        </div>
      </div>

      <ImageWithFallback src={post.image} alt={post.caption} className="w-full aspect-[4/3] object-cover rounded-lg border border-ledger-200 dark:border-vitrine-700 mb-5" />

      <p className="text-base text-ink-900 dark:text-ledger-100 leading-relaxed">{post.caption}</p>

      <div className="flex items-center gap-5 mt-5 pt-5 border-t border-ledger-200 dark:border-vitrine-700">
        <button
          onClick={() => toggleLike(post.id)}
          aria-pressed={liked}
          className={`flex items-center gap-2 text-sm transition-colors ${liked ? 'text-rust-500' : 'text-ink-700 dark:text-ledger-200 hover:text-rust-500'}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M20.8 4.6c-1.9-1.9-5-1.9-6.9 0L12 6.5l-1.9-1.9c-1.9-1.9-5-1.9-6.9 0-1.9 1.9-1.9 5 0 6.9L12 20.4l8.8-8.8c1.9-2 1.9-5.1 0-7z" /></svg>
          {post.likeCount + (liked ? 1 : 0)} likes
        </button>
        <span className="flex items-center gap-2 text-sm text-ink-700 dark:text-ledger-200">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.4-3.6A8.5 8.5 0 1 1 21 11.5z" /></svg>
          {post.commentCount} comments
        </span>
        <button
          onClick={() => toggleSave(post.id)}
          aria-pressed={saved}
          className={`ml-auto flex items-center gap-2 text-sm transition-colors ${saved ? 'text-brass-600 dark:text-brass-300' : 'text-ink-700 dark:text-ledger-200 hover:text-brass-600 dark:hover:text-brass-300'}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4-7 4V4.5a1 1 0 0 1 1-1z" /></svg>
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>
    </div>
  );
}
