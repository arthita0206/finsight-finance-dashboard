function EmptyState({ title, description, action, compact = false }) {
  return (
    <div
      className={`flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-zinc-50/85 px-6 text-center dark:border-zinc-700 dark:bg-zinc-900/55 ${
        compact ? 'py-8' : 'py-14'
      }`}
    >
      <div className="grid grid-cols-3 gap-2">
        <div className="h-3 w-12 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <div className="h-3 w-7 rounded-full bg-emerald-200 dark:bg-emerald-900/50" />
        <div className="h-3 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800" />
      </div>
      <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export default EmptyState;
