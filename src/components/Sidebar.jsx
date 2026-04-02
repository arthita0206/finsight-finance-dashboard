import { X } from 'lucide-react';

function Sidebar({ navItems, isOpen, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm transition md:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-zinc-200/80 bg-white/94 px-5 py-6 shadow-panel backdrop-blur-xl transition-transform duration-300 dark:border-zinc-800/90 dark:bg-zinc-950/94 md:sticky md:top-0 md:h-screen md:shrink-0 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-start justify-between">
            <div>
              <div className="inline-flex rounded-2xl bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white dark:bg-zinc-100 dark:text-zinc-950">
                FinSight
              </div>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Dashboard
              </h1>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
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

          <nav className="mt-10 space-y-2">
            {navItems.map(({ id, label, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={onClose}
                className="group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-zinc-600 transition hover:bg-zinc-900 hover:text-white dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                <span className="rounded-xl bg-zinc-100 p-2 text-zinc-500 transition group-hover:bg-white/10 group-hover:text-white dark:bg-zinc-900 dark:text-zinc-400 dark:group-hover:bg-zinc-700 dark:group-hover:text-white">
                  <Icon size={18} />
                </span>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
