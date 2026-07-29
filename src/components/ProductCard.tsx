import { Link } from 'react-router-dom';
import type { Product } from '../types';
import ImageWithFallback from './ImageWithFallback';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product, view = 'grid' }: { product: Product; view?: 'grid' | 'list' }) {
  const { addToCollection, isInBucket } = useApp();
  const owned = isInBucket(product.id, 'Owned');
  const wishlisted = isInBucket(product.id, 'Wishlist');

  if (view === 'list') {
    return (
      <div className="flex gap-3 p-3 rounded-lg border border-ledger-200 dark:border-vitrine-700 bg-ledger-50 dark:bg-vitrine-800 hover:border-brass-500 transition-colors">
        <Link to={`/product/${product.id}`} className="shrink-0">
          <ImageWithFallback src={product.image} alt={product.title} className="w-20 h-20 rounded-md object-cover" />
        </Link>
        <div className="flex-1 min-w-0">
          <Link to={`/product/${product.id}`} className="font-display text-base text-ink-900 dark:text-ledger-100 hover:text-brass-600 dark:hover:text-brass-300 line-clamp-1">
            {product.title}
          </Link>
          <p className="text-xs text-ink-700 dark:text-ledger-200 opacity-70 mt-0.5">{product.category} · {product.condition} · {product.location}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="font-tag text-sm text-brass-600 dark:text-brass-300">${product.price.toFixed(2)}</span>
            <div className="flex gap-1.5">
              <button
                onClick={() => addToCollection(product, 'Wishlist')}
                aria-pressed={wishlisted}
                className={`text-xs px-2.5 py-1 rounded border ${wishlisted ? 'border-brass-500 bg-brass-500/10 text-brass-600 dark:text-brass-300' : 'border-ledger-200 dark:border-vitrine-600 text-ink-900 dark:text-ledger-100'}`}
              >
                {wishlisted ? 'Wishlisted' : '+ Wishlist'}
              </button>
              <button
                onClick={() => addToCollection(product, 'Owned')}
                aria-pressed={owned}
                className={`text-xs px-2.5 py-1 rounded border ${owned ? 'border-brass-500 bg-brass-500/10 text-brass-600 dark:text-brass-300' : 'border-ledger-200 dark:border-vitrine-600 text-ink-900 dark:text-ledger-100'}`}
              >
                {owned ? 'In Collection' : '+ Collection'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group rounded-lg border border-ledger-200 dark:border-vitrine-700 bg-ledger-50 dark:bg-vitrine-800 overflow-hidden hover:border-brass-500 transition-colors flex flex-col">
      <Link to={`/product/${product.id}`} className="block relative">
        <ImageWithFallback src={product.image} alt={product.title} className="w-full aspect-square object-cover" />
        <span
          className="specimen-notch absolute top-2 left-0 bg-vitrine-900/90 text-ledger-100 text-[10px] font-tag uppercase tracking-wide pl-3 pr-2 py-1 rounded-r"
          style={{ ['--tag-border' as string]: 'var(--color-vitrine-900)' }}
        >
          {product.category}
        </span>
      </Link>
      <div className="p-3 flex flex-col gap-1 flex-1">
        <Link to={`/product/${product.id}`} className="font-display text-sm sm:text-base leading-snug text-ink-900 dark:text-ledger-100 hover:text-brass-600 dark:hover:text-brass-300 line-clamp-2">
          {product.title}
        </Link>
        <p className="text-xs text-ink-700 dark:text-ledger-200 opacity-70">{product.condition} · {product.sellerName}</p>
        <div className="flex items-center justify-between mt-1.5">
          <span className="font-tag text-sm text-brass-600 dark:text-brass-300">${product.price.toFixed(2)}</span>
          <div className="flex gap-1">
            <button
              onClick={() => addToCollection(product, 'Wishlist')}
              aria-label={wishlisted ? 'Already in wishlist' : 'Add to wishlist'}
              aria-pressed={wishlisted}
              className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${wishlisted ? 'border-brass-500 bg-brass-500/10 text-brass-600 dark:text-brass-300' : 'border-ledger-200 dark:border-vitrine-600 text-ink-900 dark:text-ledger-100 hover:border-brass-500'}`}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M20.8 4.6c-1.9-1.9-5-1.9-6.9 0L12 6.5l-1.9-1.9c-1.9-1.9-5-1.9-6.9 0-1.9 1.9-1.9 5 0 6.9L12 20.4l8.8-8.8c1.9-2 1.9-5.1 0-7z" /></svg>
            </button>
            <button
              onClick={() => addToCollection(product, 'Owned')}
              aria-label={owned ? 'Already in collection' : 'Add to collection'}
              aria-pressed={owned}
              className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${owned ? 'border-brass-500 bg-brass-500/10 text-brass-600 dark:text-brass-300' : 'border-ledger-200 dark:border-vitrine-600 text-ink-900 dark:text-ledger-100 hover:border-brass-500'}`}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
