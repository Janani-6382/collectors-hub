export function ProductCardSkeleton() {
  return (
    <div className="rounded-lg border border-ledger-200 dark:border-vitrine-700 bg-ledger-50 dark:bg-vitrine-800 overflow-hidden">
      <div className="skeleton aspect-square w-full" />
      <div className="p-3 space-y-2">
        <div className="skeleton h-3 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
        <div className="skeleton h-4 w-1/3 rounded mt-2" />
      </div>
    </div>
  );
}

export function PostCardSkeleton() {
  return (
    <div className="rounded-lg border border-ledger-200 dark:border-vitrine-700 bg-ledger-50 dark:bg-vitrine-800 overflow-hidden">
      <div className="flex items-center gap-2 p-3">
        <div className="skeleton h-8 w-8 rounded-full" />
        <div className="skeleton h-3 w-24 rounded" />
      </div>
      <div className="skeleton aspect-[4/3] w-full" />
      <div className="p-3 space-y-2">
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-2/3 rounded" />
      </div>
    </div>
  );
}

export function CollectionRowSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border border-ledger-200 dark:border-vitrine-700 bg-ledger-50 dark:bg-vitrine-800">
      <div className="skeleton h-14 w-14 rounded shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-3 w-1/2 rounded" />
        <div className="skeleton h-3 w-1/3 rounded" />
      </div>
    </div>
  );
}

export function Grid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">{children}</div>
  );
}
