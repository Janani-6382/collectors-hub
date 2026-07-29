export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 border border-dashed border-ledger-200 dark:border-vitrine-600 rounded-lg">
      <div className="w-12 h-12 rounded-full bg-ledger-200 dark:bg-vitrine-700 flex items-center justify-center mb-4">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-brass-600 dark:text-brass-300">
          <rect x="3" y="7" width="18" height="13" rx="1.5" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12h18" />
        </svg>
      </div>
      <h3 className="font-display text-lg text-ink-900 dark:text-ledger-100 mb-1">{title}</h3>
      <p className="text-sm text-ink-700 dark:text-ledger-200 max-w-xs">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 border border-rust-500/40 bg-rust-500/5 rounded-lg">
      <div className="w-12 h-12 rounded-full bg-rust-500/15 flex items-center justify-center mb-4">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-rust-500">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5" />
          <circle cx="12" cy="16" r="0.5" fill="currentColor" />
        </svg>
      </div>
      <h3 className="font-display text-lg text-ink-900 dark:text-ledger-100 mb-1">Something didn't load</h3>
      <p className="text-sm text-ink-700 dark:text-ledger-200 max-w-xs mb-4">{message}</p>
      <button
        onClick={onRetry}
        className="px-4 py-2 rounded-md bg-rust-500 text-ledger-50 text-sm font-medium hover:bg-rust-600 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}

export function NoResults({ query, onClear }: { query?: string; onClear: () => void }) {
  return (
    <EmptyState
      title="No matches found"
      description={query ? `Nothing matches "${query}" with the current filters.` : 'Nothing matches the current filters.'}
      action={
        <button
          onClick={onClear}
          className="px-4 py-2 rounded-md border border-brass-500 text-brass-600 dark:text-brass-300 text-sm font-medium hover:bg-brass-500/10 transition-colors"
        >
          Clear filters
        </button>
      }
    />
  );
}
