import { Search } from 'lucide-react';

function TransactionFilters({
  searchQuery,
  onSearchQueryChange,
  filters,
  onFiltersChange,
  sortOption,
  onSortChange,
  categoryOptions,
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,0.5fr))]">
      <label className="relative">
        <Search
          size={16}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchQueryChange(event.target.value)}
          placeholder="Search by description or category"
          className="control pl-11"
        />
      </label>

      <select
        value={filters.type}
        onChange={(event) =>
          onFiltersChange((previous) => ({ ...previous, type: event.target.value }))
        }
        className="control"
      >
        <option value="all">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        value={filters.category}
        onChange={(event) =>
          onFiltersChange((previous) => ({
            ...previous,
            category: event.target.value,
          }))
        }
        className="control"
      >
        {categoryOptions.map((category) => (
          <option key={category} value={category}>
            {category === 'all' ? 'All categories' : category}
          </option>
        ))}
      </select>

      <select
        value={sortOption}
        onChange={(event) => onSortChange(event.target.value)}
        className="control"
      >
        <option value="date-desc">Newest first</option>
        <option value="date-asc">Oldest first</option>
        <option value="amount-desc">Amount high to low</option>
        <option value="amount-asc">Amount low to high</option>
      </select>
    </div>
  );
}

export default TransactionFilters;
