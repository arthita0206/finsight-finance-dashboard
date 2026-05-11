import { ArrowDownCircle, ArrowUpCircle, PiggyBank, Wallet } from 'lucide-react';
import SummaryCard from '../components/SummaryCard';
import QuickStatChips from '../components/QuickStatChips';
import MonthlyBudgetCard from '../components/MonthlyBudgetCard';
import { formatCurrency, formatPercent } from '../utils/formatters';

function OverviewSection({
  overview,
  monthlyTarget,
  onSaveMonthlyTarget,
}) {
  const cards = [
    {
      title: 'Total Balance',
      value: formatCurrency(overview.totalBalance),
      note: 'Income minus expenses across all transactions',
      accent: 'linear-gradient(135deg, #18181b 0%, #52525b 100%)',
      icon: Wallet,
    },
    {
      title: 'Total Income',
      value: formatCurrency(overview.totalIncome),
      note: 'All income entries currently tracked',
      accent: 'linear-gradient(135deg, #166534 0%, #34d399 100%)',
      icon: ArrowUpCircle,
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(overview.totalExpenses),
      note: 'Every outgoing transaction in the dashboard',
      accent: 'linear-gradient(135deg, #991b1b 0%, #fb7185 100%)',
      icon: ArrowDownCircle,
    },
    {
      title: 'Savings Rate',
      value: formatPercent(overview.savingsRate),
      note: 'How much income remains after expenses',
      accent: 'linear-gradient(135deg, #27272a 0%, #71717a 100%)',
      icon: PiggyBank,
    },
  ];

  return (
    <section id="overview" className="space-y-5">
      <div className="grid gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
            Overview
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Stay on top of your spending
          </h2>
        </div>

        <QuickStatChips overview={overview} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)]">
        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          {cards.map((card) => (
            <SummaryCard key={card.title} {...card} />
          ))}
        </div>

        <MonthlyBudgetCard
          overview={overview}
          monthlyTarget={monthlyTarget}
          onSaveTarget={onSaveMonthlyTarget}
        />
      </div>
    </section>
  );
}

export default OverviewSection;
