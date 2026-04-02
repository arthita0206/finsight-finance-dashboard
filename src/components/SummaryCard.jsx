function SummaryCard({ title, value, note, accent, icon: Icon }) {
  return (
    <div className="panel group p-5 hover:-translate-y-1 hover:shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {value}
          </h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{note}</p>
        </div>

        <div
          className="rounded-2xl p-3 text-white shadow-soft"
          style={{ background: accent }}
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;
