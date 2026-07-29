import { useEffect, useState, useMemo, useCallback } from 'react';
import type { Product, SortOption } from '../types';
import { fetchProducts, ApiError } from '../api/mockApi';
import { CATEGORIES, CONDITIONS } from '../data/mockData';
import Toolbar from '../components/Toolbar';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton, Grid } from '../components/Skeletons';
import { ErrorState, NoResults, EmptyState } from '../components/StateViews';
import { useUrlState } from '../hooks/useUrlState';

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
];

export default function Marketplace() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading');
  const [devFail, setDevFail] = useState(false);

  const [search, setSearch] = useUrlState('q');
  const [category, setCategory] = useUrlState('category');
  const [condition, setCondition] = useUrlState('condition');
  const [sort, setSort] = useUrlState('sort', 'newest');
  const [view, setView] = useUrlState('view', 'grid');

  const load = useCallback(() => {
    setStatus('loading');
    fetchProducts(devFail)
      .then((data) => {
        setProducts(data);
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
    if (!products) return [];
    let list = products.filter((p) => {
      const matchesSearch = search ? p.title.toLowerCase().includes(search.toLowerCase()) : true;
      const matchesCategory = category ? p.category === category : true;
      const matchesCondition = condition ? p.condition === condition : true;
      return matchesSearch && matchesCategory && matchesCondition;
    });

    list = [...list].sort((a, b) => {
      switch (sort as SortOption) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'oldest': return new Date(a.listedAt).getTime() - new Date(b.listedAt).getTime();
        case 'newest':
        default: return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
      }
    });

    return list;
  }, [products, search, category, condition, sort]);

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setCondition('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-ink-900 dark:text-ledger-100">Marketplace</h1>
          <p className="text-sm text-ink-700 dark:text-ledger-200 opacity-70 mt-1">Browse collectibles listed by the community.</p>
        </div>
        <label className="hidden sm:flex items-center gap-2 text-xs text-ink-700 dark:text-ledger-200 opacity-60 shrink-0 cursor-pointer" title="Testing hook for the error state">
          <input type="checkbox" checked={devFail} onChange={(e) => setDevFail(e.target.checked)} />
          Simulate error
        </label>
      </div>

      <Toolbar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by title..."
        category={category}
        onCategoryChange={setCategory}
        categories={CATEGORIES}
        condition={condition}
        onConditionChange={setCondition}
        conditions={CONDITIONS}
        sort={sort as SortOption}
        onSortChange={(v) => setSort(v)}
        sortOptions={sortOptions}
        view={view as 'grid' | 'list'}
        onViewChange={(v) => setView(v)}
        resultCount={status === 'ready' ? filtered.length : 0}
        resultLabel="listings"
      />

      {status === 'loading' && (
        <Grid>
          {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
        </Grid>
      )}

      {status === 'error' && <ErrorState message="The marketplace listings couldn't be loaded. Check your connection and try again." onRetry={load} />}

      {status === 'ready' && filtered.length === 0 && products && products.length > 0 && (
        <NoResults query={search} onClear={clearFilters} />
      )}

      {status === 'ready' && products && products.length === 0 && (
        <EmptyState title="No listings yet" description="When collectors list items for sale, they'll show up here." />
      )}

      {status === 'ready' && filtered.length > 0 && (
        view === 'list' ? (
          <div className="flex flex-col gap-3">
            {filtered.map((p) => <ProductCard key={p.id} product={p} view="list" />)}
          </div>
        ) : (
          <Grid>
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </Grid>
        )
      )}
    </div>
  );
}
