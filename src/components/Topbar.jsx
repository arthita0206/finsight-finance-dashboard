import { Menu, Plus } from 'lucide-react';
import RoleSwitcher from './RoleSwitcher';
import ThemeToggle from './ThemeToggle';
import { useDashboard } from '../context/DashboardContext';

function Topbar({ role, onMenuClick, onCreateTransaction }) {
  const { transactions } = useDashboard();

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/80 bg-stone-100/90 px-4 py-4 backdrop-blur-xl dark:border-zinc-800/90 dark:bg-zinc-950/85 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-2xl border border-zinc-200 bg-white p-2.5 text-zinc-600 shadow-sm transition hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 md:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={18} />
          </button>

          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Welcome to FinSight
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-600 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            <span className="font-semibold text-slate-900 dark:text-white">
              {transactions.length}
            </span>{' '}
            transactions tracked
          </div>
          <RoleSwitcher role={role} />
          <ThemeToggle />
          {role === 'Admin' && (
            <button type="button" onClick={onCreateTransaction} className="btn-primary">
              <Plus size={16} />
              Add Transaction
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Topbar;
