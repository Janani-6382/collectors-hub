import { useMemo } from 'react';
import type { CollectionBucket, SortOption } from '../types';
import { CATEGORIES } from '../data/mockData';
import Toolbar from '../components/Toolbar';
import CollectionRow from '../components/CollectionRow';
import { CollectionRowSkeleton } from '../components/Skeletons';
import { EmptyState, NoResults } from '../components/StateViews';
import { useUrlState } from '../hooks/useUrlState';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

const BUCKETS: CollectionBucket[] = ['Owned', 'Wishlist', 'Selling'];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Recently added' },
  { value: 'oldest', label: 'Oldest added' },
  { value: 'price-desc', label: 'Value: high to low' },
  { value: 'price-asc', label: 'Value: low to high' },
];

const bucketCopy: Record<CollectionBucket, { title: string; empty: string }> = {
  Owned: { title: 'Owned', empty: 'Items you mark as owned will appear here.' },
  Wishlist: { title: 'Wishlist', empty: 'Save listings you want to a wishlist from the Marketplace.' },
  Selling: { title: 'Selling', empty: 'Mark items you\u2019re listing for sale to track them here.' },
};

export default function MyCollection() {
  const { collectionItems } = useApp();
  const [bucket, setBucket] = useUrlState('bucket', 'Owned');
  const [search, setSearch] = useUrlState('q');
  const [category, setCategory] = useUrlState('category');
  const [sort, setSort] = useUrlState('sort', 'newest');

  const activeBucket = (bucket as CollectionBucket) || 'Owned';

  const bucketItems = useMemo(
    () => collectionItems.filter((i) => i.bucket === activeBucket),
    [collectionItems, activeBucket]
  );

  const filtered = useMemo(() => {
    let list = bucketItems.filter((i) => {
      const matchesSearch = search ? i.title.toLowerCase().includes(search.toLowerCase()) : true;
      const matchesCategory = category ? i.category === category : true;
      return matchesSearch && matchesCategory;
    });

    list = [...list].sort((a, b) => {
      switch (sort as SortOption) {
        case 'price-asc': return a.estimatedValue - b.estimatedValue;
        case 'price-desc': return b.estimatedValue - a.estimatedValue;
        case 'oldest': return new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
        case 'newest':
        default: return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      }
    });

    return list;
  }, [bucketItems, search, category, sort]);

  const clearFilters = () => {
    setSearch('');
    setCategory('');
  };

  const totalValue = bucketItems.reduce((sum, i) => sum + i.estimatedValue, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="font-display text-2xl sm:text-3xl text-ink-900 dark:text-ledger-100">My Collection</h1>
      <p className="text-sm text-ink-700 dark:text-ledger-200 opacity-70 mt-1 mb-5">Track what you own, want, and are selling.</p>

      <div className="flex gap-1 border-b border-ledger-200 dark:border-vitrine-700 mb-5">
        {BUCKETS.map((b) => (
          <button
            key={b}
            onClick={() => setBucket(b)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
              activeBucket === b
                ? 'border-brass-500 text-ink-900 dark:text-ledger-100'
                : 'border-transparent text-ink-700 dark:text-ledger-200 opacity-60 hover:opacity-100'
            }`}
          >
            {b}
            <span className="ml-1.5 text-xs font-tag opacity-70">
              {collectionItems.filter((i) => i.bucket === b).length}
            </span>
          </button>
        ))}
      </div>

      {bucketItems.length > 0 && (
        <Toolbar
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder={`Search ${activeBucket.toLowerCase()}...`}
          category={category}
          onCategoryChange={setCategory}
          categories={CATEGORIES}
          sort={sort as SortOption}
          onSortChange={(v) => setSort(v)}
          sortOptions={sortOptions}
          resultCount={filtered.length}
          resultLabel={`items · Est. total $${totalValue.toFixed(2)}`}
        />
      )}

      {bucketItems.length === 0 && (
        <EmptyState
          title={`No items in ${bucketCopy[activeBucket].title}`}
          description={bucketCopy[activeBucket].empty}
          action={<Link to="/" className="text-sm text-brass-600 dark:text-brass-300 underline">Browse the Marketplace</Link>}
        />
      )}

      {bucketItems.length > 0 && filtered.length === 0 && (
        <NoResults query={search} onClear={clearFilters} />
      )}

      {filtered.length > 0 && (
        <div className="flex flex-col gap-3">
          {filtered.map((item) => <CollectionRow key={item.id} item={item} />)}
        </div>
      )}
    </div>
  );
}

export function MyCollectionSkeletonPreview() {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: 4 }).map((_, i) => <CollectionRowSkeleton key={i} />)}
    </div>
  );
}
