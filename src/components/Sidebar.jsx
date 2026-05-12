import { LogOut, Plus, UserCircle2, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useDashboard } from '../context/DashboardContext';
import { useAuth } from '../hooks/useAuth';

function Sidebar({ navItems, isOpen, onClose, onCreateTransaction }) {
  const { transactions } = useDashboard();
  const { user, signOut } = useAuth();

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-950/55 backdrop-blur-sm transition duration-300 md:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-[82vw] max-w-[290px] border-r border-zinc-200/80 bg-white/96 px-4 py-4 shadow-panel backdrop-blur-xl transition-transform duration-300 dark:border-zinc-800/90 dark:bg-zinc-950/96 md:sticky md:top-0 md:h-screen md:w-72 md:shrink-0 md:px-5 md:py-6 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex rounded-2xl bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white dark:bg-zinc-100 dark:text-zinc-950">
                FinSight
              </div>
              <h1 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-2xl">
                Dashboard
              </h1>
              <p className="mt-1.5 text-xs leading-6 text-slate-500 dark:text-slate-400 md:mt-2 md:text-sm">
                Financial visibility for daily decision-making.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl p-2 text-slate-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white md:hidden"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="mt-6 space-y-1.5 md:mt-10 md:space-y-2">
            {navItems.map(({ id, label, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={onClose}
                className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-zinc-600 transition hover:bg-zinc-900 hover:text-white dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white md:px-4 md:py-3"
              >
                <span className="rounded-xl bg-zinc-100 p-2 text-zinc-500 transition group-hover:bg-white/10 group-hover:text-white dark:bg-zinc-900 dark:text-zinc-400 dark:group-hover:bg-zinc-700 dark:group-hover:text-white">
                  <Icon size={17} />
                </span>
                {label}
              </a>
            ))}
          </nav>

          <div className="mt-6 space-y-3 border-t border-zinc-200/80 pt-4 md:hidden dark:border-zinc-800/90">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-white p-2 text-zinc-700 shadow-sm dark:bg-zinc-800 dark:text-zinc-200">
                  <UserCircle2 size={16} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                    Signed in
                  </p>
                  <p className="truncate text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                    {user?.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 px-3 py-3 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300">
              <span className="font-semibold text-slate-900 dark:text-white">
                {transactions.length}
              </span>{' '}
              transactions tracked
            </div>

            <div className="flex flex-col gap-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCreateTransaction();
                }}
                className="btn-primary w-full"
              >
                <Plus size={16} />
                Add Transaction
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  signOut();
                }}
                className="btn-secondary w-full"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
