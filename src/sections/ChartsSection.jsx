import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/ChartCard';
import { formatCompactCurrency, formatCurrency } from '../utils/formatters';

function TooltipContent({ active, payload, label }) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-soft dark:border-zinc-700 dark:bg-zinc-900">
      {label ? (
        <p className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">{label}</p>
      ) : null}
      <div className="space-y-1">
        {payload.map((entry) => (
          <div
            key={entry.name}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <span className="text-slate-500 dark:text-slate-400">{entry.name}</span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChartsSection({ monthlySummary, categoryBreakdown }) {
  return (
    <section id="analytics" className="grid gap-5 xl:grid-cols-2">
      <ChartCard
        title="Income vs expense trend"
        subtitle="Monthly movement across your tracked cash flow"
        hasData={monthlySummary.length > 0}
        contentClassName="h-[320px] sm:h-[340px]"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlySummary}>
            <defs>
              <linearGradient id="incomeFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#2c2c31" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#2c2c31" stopOpacity={0.03} />
              </linearGradient>
              <linearGradient id="expenseFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#ff7a8a" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#ff7a8a" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#a1a1aa" opacity={0.22} />
            <XAxis dataKey="label" stroke="#71717a" tickLine={false} axisLine={false} />
            <YAxis
              stroke="#71717a"
              tickLine={false}
              axisLine={false}
              tickFormatter={formatCompactCurrency}
            />
            <Tooltip content={<TooltipContent />} />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#2c2c31"
              fill="url(#incomeFill)"
              strokeWidth={3}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              stroke="#ff7a8a"
              fill="url(#expenseFill)"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Spending by category"
        subtitle="Expense concentration across categories"
        hasData={categoryBreakdown.length > 0}
        contentClassName="h-[320px] sm:h-[340px]"
      >
        <div className="relative flex h-full items-start justify-center rounded-3xl border border-zinc-100 bg-zinc-50/55 pt-1 pb-7 px-4 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div
            className="aspect-square h-full max-h-[220px] w-full max-w-[220px] sm:max-h-[240px] sm:max-w-[240px]"
            style={{ filter: 'brightness(1.25)' }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 12, right: 12, bottom: 12, left: 12 }}>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius="58%"
                  outerRadius="82%"
                  paddingAngle={3}
                  dataKey="value"
                  stroke="rgba(24, 24, 27, 0.7)"
                  strokeWidth={2}
                >
                  {categoryBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<TooltipContent />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 w-[calc(100%-1rem)] -translate-x-1/2 rounded-xl border border-zinc-200 bg-white/90 p-2 text-[11px] shadow-soft backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-950/70">
            <div className="grid grid-cols-2 gap-1">
              {categoryBreakdown.slice(0, 8).map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="whitespace-nowrap text-[11px] font-medium text-slate-700 dark:text-slate-200">
                    {entry.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ChartCard>

      <ChartCard
        title="Monthly balance"
        subtitle="Net result after income and expenses each month"
        hasData={monthlySummary.length > 0}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlySummary}>
            <CartesianGrid strokeDasharray="3 3" stroke="#a1a1aa" opacity={0.22} />
            <XAxis dataKey="label" stroke="#71717a" tickLine={false} axisLine={false} />
            <YAxis
              stroke="#71717a"
              tickLine={false}
              axisLine={false}
              tickFormatter={formatCompactCurrency}
            />
            <Tooltip content={<TooltipContent />} />
            <Bar dataKey="balance" radius={[12, 12, 0, 0]} fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Expense distribution"
        subtitle="Alternative category comparison for quick scanning"
        hasData={categoryBreakdown.length > 0}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={categoryBreakdown} layout="vertical" margin={{ left: 12 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#a1a1aa" opacity={0.18} />
            <XAxis
              type="number"
              stroke="#71717a"
              tickLine={false}
              axisLine={false}
              tickFormatter={formatCompactCurrency}
            />
            <YAxis
              dataKey="name"
              type="category"
              width={135}
              stroke="#71717a"
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<TooltipContent />} />
            <Bar dataKey="value" radius={[0, 12, 12, 0]}>
              {categoryBreakdown.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </section>
  );
}

export default ChartsSection;
