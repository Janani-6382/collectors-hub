import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <p className="font-tag text-brass-600 dark:text-brass-300 text-sm mb-2">404</p>
      <h1 className="font-display text-2xl text-ink-900 dark:text-ledger-100 mb-2">Page not found</h1>
      <p className="text-sm text-ink-700 dark:text-ledger-200 opacity-70 mb-6">The page you're looking for doesn't exist or moved.</p>
      <Link to="/" className="px-4 py-2 rounded-md bg-vitrine-900 dark:bg-ledger-100 text-ledger-100 dark:text-vitrine-900 text-sm font-medium inline-block">
        Back to Marketplace
      </Link>
    </div>
  );
}
