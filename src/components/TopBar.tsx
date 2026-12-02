import { Menu, Plus } from 'lucide-react';
import { PriorityFilter, StatusFilter } from '../types/task';

interface TopBarProps {
  statusFilter: StatusFilter;
  priorityFilter: PriorityFilter;
  onOpenMobileMenu: () => void;
  onCreateTask: () => void;
}

const STATUS_LABELS: Record<StatusFilter, string> = {
  all: 'All Tasks',
  pending: 'Pending Tasks',
  completed: 'Completed Tasks',
};

const PRIORITY_LABELS: Record<PriorityFilter, string> = {
  all: 'All Priorities',
  high: 'High Priority',
  medium: 'Medium Priority',
  low: 'Low Priority',
};

export function TopBar({
  statusFilter,
  priorityFilter,
  onOpenMobileMenu,
  onCreateTask,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden flex h-11 w-11 -ml-2 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 shrink-0"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="lg:hidden font-display font-bold text-zinc-900 whitespace-nowrap shrink-0">
            TaskFlow
          </span>
          <span className="lg:hidden text-zinc-300" aria-hidden="true">
            /
          </span>
          <span className="hidden lg:inline text-zinc-500 whitespace-nowrap shrink-0">
            Workspace
          </span>
          <span className="hidden lg:inline text-zinc-300" aria-hidden="true">
            /
          </span>
          <span className="font-display font-semibold text-zinc-900 truncate">
            {STATUS_LABELS[statusFilter]}
          </span>
          {priorityFilter !== 'all' && (
            <>
              <span className="hidden sm:inline text-zinc-300" aria-hidden="true">
                /
              </span>
              <span className="hidden sm:inline text-violet-700 font-medium whitespace-nowrap shrink-0">
                {PRIORITY_LABELS[priorityFilter]}
              </span>
            </>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onCreateTask}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-800 active:bg-violet-900 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 min-h-[40px]"
      >
        <Plus className="h-4 w-4 shrink-0" />
        <span>New Task</span>
      </button>
    </header>
  );
}
