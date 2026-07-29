import { useApp } from '../context/AppContext';

const toneStyles: Record<string, string> = {
  success: 'border-brass-500 text-ink-900 dark:text-ledger-100',
  info: 'border-vitrine-500 text-ink-900 dark:text-ledger-100',
  error: 'border-rust-500 text-ink-900 dark:text-ledger-100',
};

export default function ToastStack() {
  const { toasts, dismissToast } = useApp();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-[90vw] max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={`bg-ledger-50 dark:bg-vitrine-800 border-l-4 ${toneStyles[t.tone]} shadow-lg rounded-md px-4 py-3 text-sm flex items-start justify-between gap-3 animate-[fadeIn_0.15s_ease-out]`}
        >
          <span>{t.message}</span>
          <button
            onClick={() => dismissToast(t.id)}
            className="text-ink-700 dark:text-ledger-200 hover:opacity-70 shrink-0"
            aria-label="Dismiss notification"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
