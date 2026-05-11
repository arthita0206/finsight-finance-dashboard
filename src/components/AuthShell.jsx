import { BarChart3, CreditCard, Sparkles } from 'lucide-react';

function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-stone-100 px-4 py-6 dark:bg-zinc-950 sm:px-6">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl overflow-hidden rounded-[32px] border border-zinc-200/80 bg-white shadow-panel dark:border-zinc-800/80 dark:bg-zinc-950 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden border-r border-zinc-200/80 bg-zinc-950 p-10 text-white dark:border-zinc-800 lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="inline-flex rounded-2xl bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-zinc-950">
              FinSight
            </div>
            <h1 className="mt-6 max-w-md text-4xl font-extrabold tracking-tight">
              Personal finance clarity in one polished workspace.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-8 text-zinc-400">
              Track spending, review trends, and keep your monthly budget in check
              with a clean dashboard built for everyday financial decisions.
            </p>
          </div>

          <div className="mt-12 grid gap-5">
            {[
              {
                icon: BarChart3,
                title: 'Live spending overview',
                body: 'See balance, income, expenses, and savings rate at a glance with clean visual summaries.',
              },
              {
                icon: CreditCard,
                title: 'Transaction control',
                body: 'Add, edit, and organize income or expense entries with filters, search, and export tools.',
              },
              {
                icon: Sparkles,
                title: 'Useful financial insights',
                body: 'Turn activity into category breakdowns, monthly trends, and practical budget tracking.',
              },
            ].map(({ icon: Icon, title: itemTitle, body }) => (
              <div
                key={itemTitle}
                className="rounded-3xl border border-white/10 bg-white/5 px-6 py-6 backdrop-blur-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 rounded-2xl bg-white/10 p-3.5 text-white">
                    <Icon size={18} />
                  </span>
                  <div className="space-y-2">
                    <h2 className="text-xl font-semibold leading-7">{itemTitle}</h2>
                    <p className="max-w-md text-sm leading-7 text-zinc-400">{body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center bg-stone-100/60 p-6 dark:bg-zinc-950 sm:p-10">
          <div className="w-full max-w-md">
            <div className="panel p-8">
              <div className="inline-flex rounded-2xl bg-zinc-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white dark:bg-zinc-100 dark:text-zinc-950 lg:hidden">
                FinSight
              </div>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {subtitle}
              </p>

              <div className="mt-8">{children}</div>
              {footer ? <div className="mt-6">{footer}</div> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthShell;
