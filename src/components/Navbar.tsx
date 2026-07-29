import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const tabs = [
  { to: '/', label: 'Marketplace', end: true },
  { to: '/feed', label: 'Community Feed' },
  { to: '/collection', label: 'My Collection' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useApp();

  return (
    <header className="sticky top-0 z-40 bg-ledger-50/95 dark:bg-vitrine-900/95 backdrop-blur border-b border-ledger-200 dark:border-vitrine-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2 shrink-0">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-brass-500">
              <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M2.5 9.5h19" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="6.5" cy="7" r="0.8" fill="currentColor" />
            </svg>
            <span className="font-display text-lg font-semibold tracking-tight text-ink-900 dark:text-ledger-100">
              Collector's Hub
            </span>
          </NavLink>

          <nav className="hidden sm:flex items-end gap-1 h-full">
            {tabs.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium rounded-t-md transition-colors ${
                    isActive
                      ? 'bg-vitrine-900 text-ledger-100 dark:bg-vitrine-700'
                      : 'text-ink-700 dark:text-ledger-200 hover:bg-ledger-200/60 dark:hover:bg-vitrine-800'
                  }`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>

          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="w-9 h-9 rounded-full border border-ledger-200 dark:border-vitrine-600 flex items-center justify-center text-ink-900 dark:text-ledger-100 hover:border-brass-500 transition-colors shrink-0"
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" /></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" /></svg>
            )}
          </button>
        </div>

        <nav className="flex sm:hidden gap-1 pb-2 overflow-x-auto scrollbar-thin">
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-vitrine-900 text-ledger-100 dark:bg-vitrine-700'
                    : 'text-ink-700 dark:text-ledger-200 bg-ledger-200/60 dark:bg-vitrine-800'
                }`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
