import { useEffect, useState } from 'react';
import { formatCurrency, formatPercent } from '../utils/formatters';

function MonthlyBudgetCard({
  overview,
  monthlyTarget,
  onSaveTarget,
}) {
  const [draftTarget, setDraftTarget] = useState(
    monthlyTarget ? String(monthlyTarget) : ''
  );

  useEffect(() => {
    setDraftTarget(monthlyTarget ? String(monthlyTarget) : '');
  }, [monthlyTarget]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSaveTarget(draftTarget);
  };

  return (
    <div className="panel p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Monthly target
          </p>
          <h3 className="mt-2 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {formatCurrency(overview.totalExpenses)} /{' '}
            {monthlyTarget ? formatCurrency(monthlyTarget) : 'No target set'}
          </h3>
        </div>
        <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
          {monthlyTarget ? formatPercent(overview.budgetUsage) : 'Set target'}
        </span>
      </div>

      <div className="mt-5 h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-zinc-950 via-zinc-700 to-emerald-500 transition-all duration-700"
          style={{ width: `${monthlyTarget ? overview.budgetUsage : 0}%` }}
        />
      </div>

      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
        Set a monthly spending target to track your expenses against a goal that
        fits your routine.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-3">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Target amount
          </span>
          <input
            type="number"
            min="0"
            step="100"
            value={draftTarget}
            onChange={(event) => setDraftTarget(event.target.value)}
            placeholder="Enter your monthly target"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-900 outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </label>

        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn-primary">
            Save target
          </button>
          {monthlyTarget ? (
            <button
              type="button"
              onClick={() => onSaveTarget(0)}
              className="btn-secondary"
            >
              Clear target
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}

export default MonthlyBudgetCard;
