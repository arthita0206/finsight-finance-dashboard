import { LogOut, Menu, Plus, UserCircle2 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useDashboard } from '../context/DashboardContext';
import { useAuth } from '../hooks/useAuth';

function Topbar({ onMenuClick, onCreateTransaction }) {
  const { transactions } = useDashboard();
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/80 bg-stone-100/90 px-4 py-4 backdrop-blur-xl dark:border-zinc-800/90 dark:bg-zinc-950/85 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3 md:hidden">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-2xl border border-zinc-200 bg-white p-2.5 text-zinc-600 shadow-sm transition hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 md:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={18} />
          </button>

          <div>
            <h2 className="truncate text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Welcome to FinSight
            </h2>
          </div>
        </div>
      </div>

      <div className="hidden md:flex md:flex-col md:gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Welcome to FinSight
          </h2>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
          <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
            <span className="rounded-xl bg-zinc-100 p-2 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
              <UserCircle2 size={16} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                Signed in
              </p>
              <p className="truncate text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                {user?.email}
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-600 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            <span className="font-semibold text-slate-900 dark:text-white">
              {transactions.length}
            </span>{' '}
            transactions tracked
          </div>
          <ThemeToggle />
          <button type="button" onClick={onCreateTransaction} className="btn-primary">
            <Plus size={16} />
            Add Transaction
          </button>
          <button type="button" onClick={signOut} className="btn-secondary">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
