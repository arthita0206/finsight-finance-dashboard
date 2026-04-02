import { useMemo, useState } from 'react';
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
  const { transactions, role, dispatch } = useDashboard();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(defaultFilters);
  const [sortOption, setSortOption] = useState('date-desc');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [transactionToDelete, setTransactionToDelete] = useState(null);

  const categoryOptions = useMemo(() => {
    const categories = new Set(transactions.map((transaction) => transaction.category));
    return ['all', ...Array.from(categories).sort()];
  }, [transactions]);

  const visibleTransactions = useMemo(
    () => filterAndSortTransactions(transactions, searchQuery, filters, sortOption),
    [transactions, searchQuery, filters, sortOption]
  );

  const overview = useMemo(() => calculateOverview(transactions), [transactions]);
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

  const handleSubmitTransaction = (payload) => {
    if (editingTransaction) {
      dispatch({
        type: 'UPDATE_TRANSACTION',
        payload: { ...editingTransaction, ...payload },
      });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload });
    }

    handleCloseForm();
  };

  const handleDeleteTransaction = () => {
    if (!transactionToDelete) {
      return;
    }

    dispatch({ type: 'DELETE_TRANSACTION', payload: transactionToDelete.id });
    setTransactionToDelete(null);
  };

  return (
    <div className="h-screen overflow-hidden">
      <div className="mx-auto flex h-screen max-w-[1600px]">
        <Sidebar
          navItems={navItems}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
          <Topbar
            role={role}
            onMenuClick={() => setIsSidebarOpen(true)}
            onCreateTransaction={handleOpenCreate}
          />

          <main className="flex-1 px-4 pb-8 pt-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              <OverviewSection overview={overview} />

              <ChartsSection
                monthlySummary={monthlySummary}
                categoryBreakdown={categoryBreakdown}
              />

              <InsightsSection insights={insights} />

              <TransactionsSection
                transactions={visibleTransactions}
                allTransactions={transactions}
                role={role}
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
                filters={filters}
                onFiltersChange={setFilters}
                sortOption={sortOption}
                onSortChange={setSortOption}
                categoryOptions={categoryOptions}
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
      />

      <DeleteConfirmModal
        isOpen={Boolean(transactionToDelete)}
        transaction={transactionToDelete}
        onClose={() => setTransactionToDelete(null)}
        onConfirm={handleDeleteTransaction}
      />
    </div>
  );
}

export default App;
