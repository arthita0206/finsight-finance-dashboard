import { ShieldCheck } from 'lucide-react';
import { roleOptions } from '../utils/constants';
import { useDashboard } from '../context/DashboardContext';

function RoleSwitcher({ role }) {
  const { dispatch } = useDashboard();

  return (
    <label className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <span className="rounded-xl bg-zinc-100 p-2 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
        <ShieldCheck size={16} />
      </span>
      <div className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Role
        </span>
        <select
          value={role}
          onChange={(event) =>
            dispatch({ type: 'SET_ROLE', payload: event.target.value })
          }
          className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-sm font-semibold text-zinc-800 shadow-sm transition focus:border-zinc-400 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        >
          {roleOptions.map((option) => (
            <option key={option} value={option} className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
              {option}
            </option>
          ))}
        </select>
      </div>
    </label>
  );
}

export default RoleSwitcher;
