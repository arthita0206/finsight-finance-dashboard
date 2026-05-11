import { Pencil, Trash2 } from 'lucide-react';
import CategoryBadge from './CategoryBadge';
import EmptyState from './EmptyState';
import { formatCurrency, formatDate } from '../utils/formatters';

function StatusPill({ status }) {
  const isCompleted = status === 'completed';

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        isCompleted
          ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300'
          : 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300'
      }`}
    >
      {status}
    </span>
  );
}

function AmountCell({ type, amount }) {
  const income = type === 'income';

  return (
    <span
      className={`font-bold ${
        income ? 'text-emerald-600 dark:text-emerald-300' : 'text-rose-500 dark:text-rose-300'
      }`}
    >
      {income ? '+' : '-'}
      {formatCurrency(amount)}
    </span>
  );
}

function TransactionTable({
  transactions,
  onEditTransaction,
  onDeleteTransaction,
  onAddTransaction,
  hasActiveFilters,
  isLoadingTransactions = false,
}) {
  if (isLoadingTransactions) {
    return (
      <EmptyState
        title="Loading transactions"
        description="We're fetching your personal finance activity from your secure workspace."
        compact
      />
    );
  }

  if (!transactions.length) {
    return (
      <EmptyState
        title={hasActiveFilters ? 'No matching transactions' : 'No transactions yet'}
        description={
          hasActiveFilters
            ? 'Try adjusting your search, filters, or sort selection to reveal more results.'
            : 'Start by adding your first income or expense to build your dashboard.'
        }
        action={
          !hasActiveFilters ? (
            <button type="button" onClick={onAddTransaction} className="btn-primary">
              Add your first transaction
            </button>
          ) : null
        }
      />
    );
  }

  return (
    <>
      <div className="hidden overflow-hidden rounded-3xl border md:block dark:border-slate-800">
        <table className="min-w-full divide-y divide-zinc-200 text-left dark:divide-zinc-800">
          <thead className="bg-zinc-100/90 dark:bg-zinc-900/90">
            <tr className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Description</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 bg-white/95 dark:divide-zinc-800 dark:bg-zinc-950/30">
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="transition hover:bg-zinc-50/90 dark:hover:bg-zinc-900/60"
              >
                <td className="px-5 py-4 text-sm text-slate-500 dark:text-slate-400">
                  {formatDate(transaction.date)}
                </td>
                <td className="px-5 py-4">
                  <div className="font-semibold text-slate-800 dark:text-slate-100">
                    {transaction.description}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <CategoryBadge category={transaction.category} />
                </td>
                <td className="px-5 py-4 text-sm capitalize text-slate-600 dark:text-slate-300">
                  {transaction.type}
                </td>
                <td className="px-5 py-4">
                  <StatusPill status={transaction.status} />
                </td>
                <td className="px-5 py-4">
                  <AmountCell type={transaction.type} amount={transaction.amount} />
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEditTransaction(transaction)}
                      className="rounded-xl border border-zinc-200 p-2 text-zinc-500 transition hover:border-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                      aria-label={`Edit ${transaction.description}`}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteTransaction(transaction)}
                      className="rounded-xl border border-zinc-200 p-2 text-zinc-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-rose-950/30 dark:hover:text-rose-300"
                      aria-label={`Delete ${transaction.description}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:hidden">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="panel p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {formatDate(transaction.date)}
                </p>
                <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                  {transaction.description}
                </h4>
              </div>
              <AmountCell type={transaction.type} amount={transaction.amount} />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <CategoryBadge category={transaction.category} />
              <StatusPill status={transaction.status} />
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold capitalize text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                {transaction.type}
              </span>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => onEditTransaction(transaction)}
                className="btn-secondary flex-1"
              >
                <Pencil size={16} />
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDeleteTransaction(transaction)}
                className="btn-secondary flex-1 text-rose-600 hover:text-rose-700 dark:text-rose-300"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default TransactionTable;
