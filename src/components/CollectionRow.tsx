import type { CollectionBucket, CollectionItem } from '../types';
import ImageWithFallback from './ImageWithFallback';
import { useApp } from '../context/AppContext';

const BUCKETS: CollectionBucket[] = ['Owned', 'Wishlist', 'Selling'];

export default function CollectionRow({ item }: { item: CollectionItem }) {
  const { moveItem, removeFromCollection } = useApp();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-lg border border-ledger-200 dark:border-vitrine-700 bg-ledger-50 dark:bg-vitrine-800">
      <ImageWithFallback src={item.image} alt={item.title} className="w-14 h-14 rounded-md object-cover shrink-0" />

      <div className="flex-1 min-w-0">
        <p className="font-display text-sm sm:text-base text-ink-900 dark:text-ledger-100 truncate">{item.title}</p>
        <p className="text-xs text-ink-700 dark:text-ledger-200 opacity-70">
          {item.category} · Added {new Date(item.dateAdded).toLocaleDateString()} · Est. <span className="font-tag">${item.estimatedValue.toFixed(2)}</span>
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <label className="sr-only" htmlFor={`move-${item.id}`}>Move to collection</label>
        <select
          id={`move-${item.id}`}
          value={item.bucket}
          onChange={(e) => moveItem(item.id, e.target.value as CollectionBucket)}
          className="text-xs px-2 py-1.5 rounded-md border border-ledger-200 dark:border-vitrine-600 bg-ledger-50 dark:bg-vitrine-800 text-ink-900 dark:text-ledger-100"
        >
          {BUCKETS.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
        <button
          onClick={() => removeFromCollection(item.id)}
          aria-label={`Remove ${item.title}`}
          className="w-8 h-8 rounded-md border border-ledger-200 dark:border-vitrine-600 text-ink-700 dark:text-ledger-200 hover:border-rust-500 hover:text-rust-500 flex items-center justify-center transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M9 6V4h6v2M6 6l1 14h10l1-14" /></svg>
        </button>
      </div>
    </div>
  );
}
