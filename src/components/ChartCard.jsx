import EmptyState from './EmptyState';

function ChartCard({
  title,
  subtitle,
  children,
  hasData = true,
  contentClassName = 'h-[320px]',
}) {
  return (
    <section className="panel p-5">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>

      <div className={contentClassName}>
        {hasData ? (
          children
        ) : (
          <EmptyState
            title="No chart data"
            description="Add or keep transactions to populate this visualization."
            compact
          />
        )}
      </div>
    </section>
  );
}

export default ChartCard;
