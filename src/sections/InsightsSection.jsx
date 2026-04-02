import InsightCard from '../components/InsightCard';
import EmptyState from '../components/EmptyState';

function InsightsSection({ insights }) {
  return (
    <section id="insights" className="space-y-4">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
          Insights
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Derived highlights from your transaction data
        </h2>
      </div>

      {insights.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {insights.map((insight) => (
            <InsightCard key={insight.title} {...insight} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No insights available"
          description="Insights will appear automatically once transaction data is available."
          compact
        />
      )}
    </section>
  );
}

export default InsightsSection;
