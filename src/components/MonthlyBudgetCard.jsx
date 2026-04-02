import { formatCurrency, formatPercent } from '../utils/formatters';

function MonthlyBudgetCard({ overview }) {
  return (
    <div className="panel p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Budget progress
          </p>
          <h3 className="mt-2 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {formatCurrency(overview.totalExpenses)} / {formatCurrency(overview.monthlyBudget)}
          </h3>
        </div>
        <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
          {formatPercent(overview.budgetUsage)}
        </span>
      </div>

      <div className="mt-5 h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-zinc-950 via-zinc-700 to-emerald-500 transition-all duration-700"
          style={{ width: `${overview.budgetUsage}%` }}
        />
      </div>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
        Tracks current total expenses against a sample monthly budget target.
      </p>
    </div>
  );
}

export default MonthlyBudgetCard;
