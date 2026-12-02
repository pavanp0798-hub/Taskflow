import { TaskStats } from '../types/task';

interface StatsBarProps {
  stats: TaskStats;
}

export function StatsBar({ stats }: StatsBarProps) {
  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <section aria-label="Task statistics">
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
        <div className="p-5 sm:px-6">
          <p className="text-xs font-medium text-zinc-500">Total Tasks</p>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 tabular-nums">
              {stats.total}
            </span>
            <span className="text-xs text-zinc-500 whitespace-nowrap">
              All recorded items
            </span>
          </div>
        </div>

        <div className="p-5 sm:px-6">
          <p className="text-xs font-medium text-zinc-500">Pending</p>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-violet-700 tabular-nums">
              {stats.pending}
            </span>
            <span className="text-xs text-zinc-500 whitespace-nowrap">
              Active queue
            </span>
          </div>
        </div>

        <div className="p-5 sm:px-6">
          <p className="text-xs font-medium text-zinc-500">Completed</p>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-emerald-700 tabular-nums">
              {stats.completed}
            </span>
            <span className="text-xs text-zinc-500 font-mono tabular-nums whitespace-nowrap">
              {completionRate}% done
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
