function InsightCard({ title, value, description }) {
  return (
    <div className="panel p-5">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
      <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {value}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default InsightCard;
