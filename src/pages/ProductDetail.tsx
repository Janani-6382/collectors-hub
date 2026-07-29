import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Product } from '../types';
import { fetchProductById } from '../api/mockApi';
import ImageWithFallback from '../components/ImageWithFallback';
import { useApp } from '../context/AppContext';
import { ErrorState, EmptyState } from '../components/StateViews';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null | undefined>(undefined);
  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading');
  const { addToCollection, isInBucket } = useApp();

  const load = () => {
    if (!id) return;
    setStatus('loading');
    fetchProductById(id)
      .then((data) => {
        setProduct(data);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  };

  useEffect(load, [id]);

  if (status === 'loading') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="skeleton aspect-square sm:aspect-[16/10] w-full rounded-lg mb-6" />
        <div className="skeleton h-6 w-2/3 rounded mb-3" />
        <div className="skeleton h-4 w-1/3 rounded" />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <ErrorState message="This listing couldn't be loaded." onRetry={load} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <EmptyState title="Listing not found" description="This item may have been removed or the link is incorrect." action={<Link to="/" className="text-sm text-brass-600 dark:text-brass-300 underline">Back to Marketplace</Link>} />
      </div>
    );
  }

  const owned = isInBucket(product.id, 'Owned');
  const wishlisted = isInBucket(product.id, 'Wishlist');
  const selling = isInBucket(product.id, 'Selling');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Link to="/" className="text-sm text-ink-700 dark:text-ledger-200 hover:text-brass-600 dark:hover:text-brass-300 mb-4 inline-flex items-center gap-1">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
        Marketplace
      </Link>

      <div className="grid sm:grid-cols-2 gap-8 mt-2">
        <ImageWithFallback src={product.image} alt={product.title} className="w-full aspect-square object-cover rounded-lg border border-ledger-200 dark:border-vitrine-700" />

        <div>
          <span className="inline-block text-[10px] font-tag uppercase tracking-wide bg-vitrine-900 text-ledger-100 px-2 py-1 rounded mb-3">{product.category}</span>
          <h1 className="font-display text-2xl sm:text-3xl text-ink-900 dark:text-ledger-100">{product.title}</h1>
          <p className="font-tag text-2xl text-brass-600 dark:text-brass-300 mt-3">${product.price.toFixed(2)}</p>

          <dl className="grid grid-cols-2 gap-y-2 gap-x-4 mt-5 text-sm">
            <dt className="text-ink-700 dark:text-ledger-200 opacity-60">Condition</dt>
            <dd className="text-ink-900 dark:text-ledger-100">{product.condition}</dd>
            <dt className="text-ink-700 dark:text-ledger-200 opacity-60">Seller</dt>
            <dd className="text-ink-900 dark:text-ledger-100">{product.sellerName}</dd>
            <dt className="text-ink-700 dark:text-ledger-200 opacity-60">Location</dt>
            <dd className="text-ink-900 dark:text-ledger-100">{product.location}</dd>
            <dt className="text-ink-700 dark:text-ledger-200 opacity-60">Listed</dt>
            <dd className="text-ink-900 dark:text-ledger-100">{new Date(product.listedAt).toLocaleDateString()}</dd>
          </dl>

          <p className="text-sm text-ink-900 dark:text-ledger-100 mt-5 leading-relaxed">{product.description}</p>

          <div className="flex flex-wrap gap-2 mt-6">
            <button
              onClick={() => addToCollection(product, 'Owned')}
              className={`px-4 py-2 rounded-md text-sm font-medium border transition-colors ${owned ? 'border-brass-500 bg-brass-500/10 text-brass-600 dark:text-brass-300' : 'border-vitrine-900 dark:border-ledger-100 bg-vitrine-900 dark:bg-ledger-100 text-ledger-100 dark:text-vitrine-900'}`}
            >
              {owned ? '✓ In Collection' : 'Add to Collection'}
            </button>
            <button
              onClick={() => addToCollection(product, 'Wishlist')}
              className={`px-4 py-2 rounded-md text-sm font-medium border transition-colors ${wishlisted ? 'border-brass-500 bg-brass-500/10 text-brass-600 dark:text-brass-300' : 'border-ledger-200 dark:border-vitrine-600 text-ink-900 dark:text-ledger-100'}`}
            >
              {wishlisted ? '✓ Wishlisted' : '+ Wishlist'}
            </button>
            <button
              onClick={() => addToCollection(product, 'Selling')}
              className={`px-4 py-2 rounded-md text-sm font-medium border transition-colors ${selling ? 'border-brass-500 bg-brass-500/10 text-brass-600 dark:text-brass-300' : 'border-ledger-200 dark:border-vitrine-600 text-ink-900 dark:text-ledger-100'}`}
            >
              {selling ? '✓ Listed for Selling' : '+ Mark as Selling'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
