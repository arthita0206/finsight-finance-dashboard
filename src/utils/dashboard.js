import { categoryColors } from './constants';
import { formatCurrency, formatMonth } from './formatters';

export function calculateOverview(transactions, monthlyTarget = 0) {
  const totalIncome = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  const totalBalance = totalIncome - totalExpenses;
  const savingsRate = totalIncome ? (totalBalance / totalIncome) * 100 : 0;
  const monthlyBudget = Math.max(0, Number(monthlyTarget) || 0);
  const budgetUsage = monthlyBudget ? Math.min((totalExpenses / monthlyBudget) * 100, 100) : 0;

  return {
    totalIncome,
    totalExpenses,
    totalBalance,
    savingsRate,
    monthlyBudget,
    budgetUsage,
  };
}

export function filterAndSortTransactions(transactions, searchQuery, filters, sortOption) {
  const query = searchQuery.trim().toLowerCase();

  const filtered = transactions.filter((transaction) => {
    const matchesQuery =
      !query ||
      transaction.description.toLowerCase().includes(query) ||
      transaction.category.toLowerCase().includes(query);

    const matchesType = filters.type === 'all' || transaction.type === filters.type;
    const matchesCategory =
      filters.category === 'all' || transaction.category === filters.category;

    return matchesQuery && matchesType && matchesCategory;
  });

  return [...filtered].sort((left, right) => {
    switch (sortOption) {
      case 'amount-asc':
        return left.amount - right.amount;
      case 'amount-desc':
        return right.amount - left.amount;
      case 'date-asc':
        return new Date(left.date) - new Date(right.date);
      case 'date-desc':
      default:
        return new Date(right.date) - new Date(left.date);
    }
  });
}

export function buildMonthlySummary(transactions) {
  const monthlyMap = transactions.reduce((accumulator, transaction) => {
    const key = transaction.date.slice(0, 7);

    if (!accumulator[key]) {
      accumulator[key] = {
        month: key,
        income: 0,
        expenses: 0,
      };
    }

    if (transaction.type === 'income') {
      accumulator[key].income += Number(transaction.amount);
    } else {
      accumulator[key].expenses += Number(transaction.amount);
    }

    return accumulator;
  }, {});

  return Object.values(monthlyMap)
    .sort((left, right) => left.month.localeCompare(right.month))
    .map((item) => ({
      label: formatMonth(`${item.month}-01`),
      income: item.income,
      expenses: item.expenses,
      balance: item.income - item.expenses,
    }));
}

export function buildCategoryBreakdown(transactions) {
  const categoryMap = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((accumulator, transaction) => {
      accumulator[transaction.category] =
        (accumulator[transaction.category] || 0) + Number(transaction.amount);
      return accumulator;
    }, {});

  return Object.entries(categoryMap)
    .map(([name, value]) => ({
      name,
      value,
      color: categoryColors[name] || '#52525b',
    }))
    .sort((left, right) => right.value - left.value);
}

export function buildInsights(transactions) {
  if (!transactions.length) {
    return [];
  }

  const monthlySummary = buildMonthlySummary(transactions);
  const categoryBreakdown = buildCategoryBreakdown(transactions);
  const currentMonth = transactions
    .map((transaction) => transaction.date.slice(0, 7))
    .sort()
    .at(-1);
  const currentMonthTransactions = transactions.filter((transaction) =>
    transaction.date.startsWith(currentMonth)
  );
  const previousMonth = monthlySummary.at(-2);
  const latestMonth = monthlySummary.at(-1);
  const biggestExpense = currentMonthTransactions
    .filter((transaction) => transaction.type === 'expense')
    .sort((left, right) => right.amount - left.amount)[0];
  const bestSavingsMonth = [...monthlySummary].sort(
    (left, right) => right.balance - left.balance
  )[0];
  const averageMonthlySpend =
    monthlySummary.reduce((total, month) => total + month.expenses, 0) /
    monthlySummary.length;
  const thisVsLastMonth = previousMonth
    ? latestMonth.expenses - previousMonth.expenses
    : latestMonth.expenses;

  return [
    {
      title: 'Highest spending category',
      value: categoryBreakdown[0]?.name || 'N/A',
      description: categoryBreakdown[0]
        ? `${formatCurrency(categoryBreakdown[0].value)} spent in total`
        : 'No expense data available',
    },
    {
      title: 'This month vs last month',
      value: `${thisVsLastMonth >= 0 ? '+' : ''}${formatCurrency(Math.abs(thisVsLastMonth))}`,
      description: previousMonth
        ? `${thisVsLastMonth >= 0 ? 'Higher' : 'Lower'} expense compared with last month`
        : 'First month in the dataset',
    },
    {
      title: 'Total transactions',
      value: String(transactions.length),
      description: 'Across income and expense activity',
    },
    {
      title: 'Biggest expense this month',
      value: biggestExpense?.description || 'No expenses',
      description: biggestExpense
        ? `${formatCurrency(biggestExpense.amount)} in ${biggestExpense.category}`
        : 'No expense entries in the current month',
    },
    {
      title: 'Average monthly spend',
      value: formatCurrency(averageMonthlySpend),
      description: 'Mean expense amount across all active months',
    },
    {
      title: 'Best savings month',
      value: bestSavingsMonth?.label || 'N/A',
      description: bestSavingsMonth
        ? `${formatCurrency(bestSavingsMonth.balance)} retained after expenses`
        : 'Insufficient data',
    },
  ];
}

export function exportTransactionsToCsv(transactions) {
  const header = ['Date', 'Description', 'Amount', 'Category', 'Type', 'Status'];
  const rows = transactions.map((transaction) => [
    transaction.date,
    transaction.description,
    formatCurrency(transaction.amount),
    transaction.category,
    transaction.type,
    transaction.status,
  ]);

  return [header, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value).replaceAll('"', '""')}"`)
        .join(',')
    )
    .join('\n');
}
