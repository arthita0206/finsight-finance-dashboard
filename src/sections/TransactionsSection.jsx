import { Plus } from 'lucide-react';
import ExportButton from '../components/ExportButton';
import TransactionFilters from '../components/TransactionFilters';
import TransactionTable from '../components/TransactionTable';

function TransactionsSection({
  transactions,
  allTransactions,
  role,
  searchQuery,
  onSearchQueryChange,
  filters,
  onFiltersChange,
  sortOption,
  onSortChange,
  categoryOptions,
  onAddTransaction,
  onEditTransaction,
  onDeleteTransaction,
}) {
  const hasActiveFilters =
    Boolean(searchQuery.trim()) || filters.type !== 'all' || filters.category !== 'all';

  return (
    <section id="transactions" className="space-y-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
            Transactions
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Search, filter, and manage your activity
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Viewer mode is read-only. Switch to Admin to add, edit, or delete transactions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <ExportButton transactions={allTransactions} />
          {role === 'Admin' ? (
            <button type="button" onClick={onAddTransaction} className="btn-primary">
              <Plus size={16} />
              Add Transaction
            </button>
          ) : null}
        </div>
      </div>

      <div className="panel space-y-5 p-5">
        <TransactionFilters
          searchQuery={searchQuery}
          onSearchQueryChange={onSearchQueryChange}
          filters={filters}
          onFiltersChange={onFiltersChange}
          sortOption={sortOption}
          onSortChange={onSortChange}
          categoryOptions={categoryOptions}
        />

        <TransactionTable
          transactions={transactions}
          role={role}
          onEditTransaction={onEditTransaction}
          onDeleteTransaction={onDeleteTransaction}
          onAddTransaction={onAddTransaction}
          hasActiveFilters={hasActiveFilters}
        />
      </div>
    </section>
  );
}

export default TransactionsSection;
