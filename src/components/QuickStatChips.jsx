import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

function QuickStatChips({ overview }) {
  const items = [
    {
      label: 'Cash flow',
      value: formatCurrency(overview.totalBalance),
      icon: Wallet,
      positive: overview.totalBalance >= 0,
    },
    {
      label: 'Income',
      value: formatCurrency(overview.totalIncome),
      icon: ArrowUpRight,
      positive: true,
    },
    {
      label: 'Expense',
      value: formatCurrency(overview.totalExpenses),
      icon: ArrowDownRight,
      positive: false,
    },
  ];

  return (
    <div className="grid w-full gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {items.map(({ label, value, icon: Icon, positive }) => (
        <div
          key={label}
          className="flex min-h-[88px] items-center gap-3 rounded-2xl border border-zinc-200 bg-white/95 px-4 py-3 text-sm shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
              positive
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'bg-rose-50 text-rose-500 dark:bg-rose-950/40 dark:text-rose-300'
            }`}
          >
            <Icon size={16} />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
              {label}
            </p>
            <p className="mt-1 truncate font-semibold text-slate-800 dark:text-slate-100">
              {value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default QuickStatChips;
