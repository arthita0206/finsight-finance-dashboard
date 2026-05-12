import { useEffect, useMemo, useState } from 'react';
import { BarChart3, LayoutDashboard, ReceiptText, Sparkles } from 'lucide-react';
import { useDashboard } from './context/DashboardContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import OverviewSection from './sections/OverviewSection';
import ChartsSection from './sections/ChartsSection';
import InsightsSection from './sections/InsightsSection';
import TransactionsSection from './sections/TransactionsSection';
import TransactionFormModal from './components/TransactionFormModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import {
  buildCategoryBreakdown,
  buildInsights,
  buildMonthlySummary,
  calculateOverview,
  filterAndSortTransactions,
} from './utils/dashboard';

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'insights', label: 'Insights', icon: Sparkles },
  { id: 'transactions', label: 'Transactions', icon: ReceiptText },
];

const defaultFilters = {
  type: 'all',
  category: 'all',
};

function App() {
  const {
    transactions,
    monthlyTarget,
    addTransaction,
    editTransaction,
    removeTransaction,
    setMonthlyTarget,
    isLoadingTransactions,
    transactionError,
    transactionSuccess,
    clearTransactionMessages,
  } = useDashboard();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(defaultFilters);
  const [sortOption, setSortOption] = useState('date-desc');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [transactionToDelete, setTransactionToDelete] = useState(null);
  const [isSavingTransaction, setIsSavingTransaction] = useState(false);
  const [isDeletingTransaction, setIsDeletingTransaction] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return undefined;
    }

    document.body.style.overflow = isSidebarOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isSidebarOpen]);

  const categoryOptions = useMemo(() => {
    const categories = new Set(transactions.map((transaction) => transaction.category));
    return ['all', ...Array.from(categories).sort()];
  }, [transactions]);

  const visibleTransactions = useMemo(
    () => filterAndSortTransactions(transactions, searchQuery, filters, sortOption),
    [transactions, searchQuery, filters, sortOption]
  );

  const overview = useMemo(
    () => calculateOverview(transactions, monthlyTarget),
    [monthlyTarget, transactions]
  );
  const monthlySummary = useMemo(() => buildMonthlySummary(transactions), [transactions]);
  const categoryBreakdown = useMemo(
    () => buildCategoryBreakdown(transactions),
    [transactions]
  );
  const insights = useMemo(() => buildInsights(transactions), [transactions]);

  const handleOpenCreate = () => {
    setEditingTransaction(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingTransaction(null);
    setIsFormOpen(false);
  };

  const handleSubmitTransaction = async (payload) => {
    setIsSavingTransaction(true);
    let result;

    if (editingTransaction) {
      result = await editTransaction({ ...editingTransaction, ...payload });
    } else {
      result = await addTransaction(payload);
    }

    setIsSavingTransaction(false);

    if (!result?.error) {
      handleCloseForm();
    }
  };

  const handleDeleteTransaction = async () => {
    if (!transactionToDelete) {
      return;
    }

    setIsDeletingTransaction(true);
    const result = await removeTransaction(transactionToDelete.id);
    setIsDeletingTransaction(false);

    if (!result?.error) {
      setTransactionToDelete(null);
    }
  };

  return (
    <div className="h-screen overflow-hidden">
      <div className="mx-auto flex h-screen max-w-[1600px]">
        <Sidebar
          navItems={navItems}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onCreateTransaction={handleOpenCreate}
        />

        <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
          <Topbar
            onMenuClick={() => setIsSidebarOpen(true)}
            onCreateTransaction={handleOpenCreate}
          />

          <main className="flex-1 px-4 pb-8 pt-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {transactionError ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300">
                  <div className="flex items-center justify-between gap-4">
                    <span>{transactionError}</span>
                    <button
                      type="button"
                      onClick={clearTransactionMessages}
                      className="text-xs font-semibold uppercase tracking-[0.18em]"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ) : null}

              {transactionSuccess ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300">
                  <div className="flex items-center justify-between gap-4">
                    <span>{transactionSuccess}</span>
                    <button
                      type="button"
                      onClick={clearTransactionMessages}
                      className="text-xs font-semibold uppercase tracking-[0.18em]"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ) : null}

              <OverviewSection
                overview={overview}
                monthlyTarget={monthlyTarget}
                onSaveMonthlyTarget={setMonthlyTarget}
              />

              <ChartsSection
                monthlySummary={monthlySummary}
                categoryBreakdown={categoryBreakdown}
              />

              <InsightsSection insights={insights} />

              <TransactionsSection
                transactions={visibleTransactions}
                allTransactions={transactions}
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
                filters={filters}
                onFiltersChange={setFilters}
                sortOption={sortOption}
                onSortChange={setSortOption}
                categoryOptions={categoryOptions}
                isLoadingTransactions={isLoadingTransactions}
                onAddTransaction={handleOpenCreate}
                onEditTransaction={handleOpenEdit}
                onDeleteTransaction={setTransactionToDelete}
              />
            </div>
          </main>
        </div>
      </div>

      <TransactionFormModal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmitTransaction}
        transaction={editingTransaction}
        isSubmitting={isSavingTransaction}
      />

      <DeleteConfirmModal
        isOpen={Boolean(transactionToDelete)}
        transaction={transactionToDelete}
        onClose={() => setTransactionToDelete(null)}
        onConfirm={handleDeleteTransaction}
        isDeleting={isDeletingTransaction}
      />
    </div>
  );
}

export default App;
