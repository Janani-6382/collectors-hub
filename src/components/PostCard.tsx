import { Link } from 'react-router-dom';
import type { Post } from '../types';
import ImageWithFallback from './ImageWithFallback';
import { useApp } from '../context/AppContext';

function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  if (hours < 1) return 'just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function PostCard({ post }: { post: Post }) {
  const { likedPostIds, toggleLike, savedPostIds, toggleSave } = useApp();
  const liked = likedPostIds.has(post.id);
  const saved = savedPostIds.has(post.id);
  const likeCount = post.likeCount + (liked ? 1 : 0);

  return (
    <div className="rounded-lg border border-ledger-200 dark:border-vitrine-700 bg-ledger-50 dark:bg-vitrine-800 overflow-hidden hover:border-brass-500 transition-colors">
      <div className="flex items-center gap-2 p-3">
        <ImageWithFallback src={post.user.avatar} alt={post.user.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink-900 dark:text-ledger-100 truncate">{post.user.name}</p>
          <p className="text-xs text-ink-700 dark:text-ledger-200 opacity-60">{timeAgo(post.postedAt)} · {post.category}</p>
        </div>
      </div>

      <Link to={`/post/${post.id}`} className="block">
        <ImageWithFallback src={post.image} alt={post.caption} className="w-full aspect-[4/3] object-cover" />
      </Link>

      <div className="p-3">
        <p className="text-sm text-ink-900 dark:text-ledger-100 line-clamp-2">{post.caption}</p>
        <div className="flex items-center gap-4 mt-3">
          <button
            onClick={() => toggleLike(post.id)}
            aria-pressed={liked}
            className={`flex items-center gap-1.5 text-sm transition-colors ${liked ? 'text-rust-500' : 'text-ink-700 dark:text-ledger-200 hover:text-rust-500'}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M20.8 4.6c-1.9-1.9-5-1.9-6.9 0L12 6.5l-1.9-1.9c-1.9-1.9-5-1.9-6.9 0-1.9 1.9-1.9 5 0 6.9L12 20.4l8.8-8.8c1.9-2 1.9-5.1 0-7z" /></svg>
            {likeCount}
          </button>
          <Link to={`/post/${post.id}`} className="flex items-center gap-1.5 text-sm text-ink-700 dark:text-ledger-200 hover:text-brass-600 dark:hover:text-brass-300">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.4-3.6A8.5 8.5 0 1 1 21 11.5z" /></svg>
            {post.commentCount}
          </Link>
          <button
            onClick={() => toggleSave(post.id)}
            aria-pressed={saved}
            aria-label={saved ? 'Unsave post' : 'Save post'}
            className={`ml-auto transition-colors ${saved ? 'text-brass-600 dark:text-brass-300' : 'text-ink-700 dark:text-ledger-200 hover:text-brass-600 dark:hover:text-brass-300'}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M6 3.5h12a1 1 0 0 1 1 1V21l-7-4-7 4V4.5a1 1 0 0 1 1-1z" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
