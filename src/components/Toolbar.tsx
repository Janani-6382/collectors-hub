import type { Category, Condition, SortOption } from '../types';

interface ToolbarProps {
  search: string;
  onSearchChange: (v: string) => void;
  searchPlaceholder: string;

  category: string;
  onCategoryChange: (v: string) => void;
  categories: Category[];

  condition?: string;
  onConditionChange?: (v: string) => void;
  conditions?: Condition[];

  sort?: SortOption;
  onSortChange?: (v: SortOption) => void;
  sortOptions?: { value: SortOption; label: string }[];

  view?: 'grid' | 'list';
  onViewChange?: (v: 'grid' | 'list') => void;

  resultCount: number;
  resultLabel: string;
}

export default function Toolbar({
  search,
  onSearchChange,
  searchPlaceholder,
  category,
  onCategoryChange,
  categories,
  condition,
  onConditionChange,
  conditions,
  sort,
  onSortChange,
  sortOptions,
  view,
  onViewChange,
  resultCount,
  resultLabel,
}: ToolbarProps) {
  return (
    <div className="mb-5">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 min-w-0">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-700 dark:text-ledger-200 opacity-60"
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full pl-9 pr-3 py-2.5 rounded-md border border-ledger-200 dark:border-vitrine-600 bg-ledger-50 dark:bg-vitrine-800 text-sm text-ink-900 dark:text-ledger-100 placeholder:text-ink-700/50 dark:placeholder:text-ledger-200/40 focus:outline-none focus:ring-2 focus:ring-brass-500"
          />
        </div>

        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="px-3 py-2.5 rounded-md border border-ledger-200 dark:border-vitrine-600 bg-ledger-50 dark:bg-vitrine-800 text-sm text-ink-900 dark:text-ledger-100 focus:outline-none focus:ring-2 focus:ring-brass-500"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {conditions && onConditionChange && (
          <select
            value={condition}
            onChange={(e) => onConditionChange(e.target.value)}
            className="px-3 py-2.5 rounded-md border border-ledger-200 dark:border-vitrine-600 bg-ledger-50 dark:bg-vitrine-800 text-sm text-ink-900 dark:text-ledger-100 focus:outline-none focus:ring-2 focus:ring-brass-500"
          >
            <option value="">All conditions</option>
            {conditions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        )}

        {sortOptions && onSortChange && (
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="px-3 py-2.5 rounded-md border border-ledger-200 dark:border-vitrine-600 bg-ledger-50 dark:bg-vitrine-800 text-sm text-ink-900 dark:text-ledger-100 focus:outline-none focus:ring-2 focus:ring-brass-500"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        )}

        {view && onViewChange && (
          <div className="flex rounded-md border border-ledger-200 dark:border-vitrine-600 overflow-hidden shrink-0">
            <button
              onClick={() => onViewChange('grid')}
              aria-label="Grid view"
              aria-pressed={view === 'grid'}
              className={`px-3 py-2.5 ${view === 'grid' ? 'bg-vitrine-900 text-ledger-100 dark:bg-vitrine-600' : 'bg-ledger-50 dark:bg-vitrine-800 text-ink-900 dark:text-ledger-100'}`}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
            </button>
            <button
              onClick={() => onViewChange('list')}
              aria-label="List view"
              aria-pressed={view === 'list'}
              className={`px-3 py-2.5 ${view === 'list' ? 'bg-vitrine-900 text-ledger-100 dark:bg-vitrine-600' : 'bg-ledger-50 dark:bg-vitrine-800 text-ink-900 dark:text-ledger-100'}`}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        )}
      </div>

      <p className="mt-2.5 text-xs font-tag uppercase tracking-wide text-ink-700 dark:text-ledger-200 opacity-70">
        {resultCount} {resultLabel}
      </p>
    </div>
  );
}
