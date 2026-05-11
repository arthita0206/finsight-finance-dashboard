function ScreenLoader({ label = 'Loading secure workspace...' }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-100 px-6 dark:bg-zinc-950">
      <div className="panel w-full max-w-md p-8 text-center">
        <div className="mx-auto h-12 w-12 animate-pulse rounded-2xl bg-zinc-900 dark:bg-zinc-100" />
        <h2 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
          Checking your session
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{label}</p>
      </div>
    </div>
  );
}

export default ScreenLoader;
