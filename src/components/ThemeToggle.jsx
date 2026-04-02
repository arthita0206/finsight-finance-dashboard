import { Moon, SunMedium } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';

function ThemeToggle() {
  const { theme, dispatch } = useDashboard();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={() =>
        dispatch({ type: 'SET_THEME', payload: isDark ? 'light' : 'dark' })
      }
      className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm transition hover:border-zinc-400 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-white"
    >
      {isDark ? <SunMedium size={16} /> : <Moon size={16} />}
      {isDark ? 'Light' : 'Dark'} mode
    </button>
  );
}

export default ThemeToggle;
