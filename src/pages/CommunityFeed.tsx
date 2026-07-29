import { useEffect, useState, useMemo, useCallback } from 'react';
import type { Post } from '../types';
import { fetchPosts, ApiError } from '../api/mockApi';
import { CATEGORIES } from '../data/mockData';
import Toolbar from '../components/Toolbar';
import PostCard from '../components/PostCard';
import { PostCardSkeleton, Grid } from '../components/Skeletons';
import { ErrorState, NoResults, EmptyState } from '../components/StateViews';
import { useUrlState } from '../hooks/useUrlState';

export default function CommunityFeed() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading');
  const [devFail, setDevFail] = useState(false);

  const [search, setSearch] = useUrlState('q');
  const [category, setCategory] = useUrlState('category');

  const load = useCallback(() => {
    setStatus('loading');
    fetchPosts(devFail)
      .then((data) => {
        setPosts(data);
        setStatus('ready');
      })
      .catch((err) => {
        setStatus('error');
        if (!(err instanceof ApiError)) console.error(err);
      });
  }, [devFail]);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    if (!posts) return [];
    return posts.filter((p) => {
      const matchesSearch = search ? p.caption.toLowerCase().includes(search.toLowerCase()) : true;
      const matchesCategory = category ? p.category === category : true;
      return matchesSearch && matchesCategory;
    });
  }, [posts, search, category]);

  const clearFilters = () => {
    setSearch('');
    setCategory('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-ink-900 dark:text-ledger-100">Community Feed</h1>
          <p className="text-sm text-ink-700 dark:text-ledger-200 opacity-70 mt-1">See what fellow collectors are sharing.</p>
        </div>
        <label className="hidden sm:flex items-center gap-2 text-xs text-ink-700 dark:text-ledger-200 opacity-60 shrink-0 cursor-pointer" title="Testing hook for the error state">
          <input type="checkbox" checked={devFail} onChange={(e) => setDevFail(e.target.checked)} />
          Simulate error
        </label>
      </div>

      <Toolbar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search posts..."
        category={category}
        onCategoryChange={setCategory}
        categories={CATEGORIES}
        resultCount={status === 'ready' ? filtered.length : 0}
        resultLabel="posts"
      />

      {status === 'loading' && (
        <Grid>
          {Array.from({ length: 8 }).map((_, i) => <PostCardSkeleton key={i} />)}
        </Grid>
      )}

      {status === 'error' && <ErrorState message="The community feed couldn't be loaded. Check your connection and try again." onRetry={load} />}

      {status === 'ready' && filtered.length === 0 && posts && posts.length > 0 && (
        <NoResults query={search} onClear={clearFilters} />
      )}

      {status === 'ready' && posts && posts.length === 0 && (
        <EmptyState title="No posts yet" description="When collectors share finds with the community, they'll show up here." />
      )}

      {status === 'ready' && filtered.length > 0 && (
        <Grid>
          {filtered.map((p) => <PostCard key={p.id} post={p} />)}
        </Grid>
      )}
    </div>
  );
}
