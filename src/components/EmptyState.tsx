import { ClipboardList, Plus, SearchX } from 'lucide-react';

interface EmptyStateProps {
  hasAnyTasks: boolean;
  onCreateTask: () => void;
  onResetFilters: () => void;
}

export function EmptyState({
  hasAnyTasks,
  onCreateTask,
  onResetFilters,
}: EmptyStateProps) {
  if (!hasAnyTasks) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
          <ClipboardList className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-zinc-900">
          No tasks yet
        </h3>
        <p className="mt-1.5 max-w-sm text-sm text-zinc-600">
          Start organizing your work by adding your first task with a priority and due date.
        </p>
        <button
          type="button"
          onClick={onCreateTask}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-violet-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Create First Task</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500">
        <SearchX className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-base font-semibold text-zinc-900">
        No matching tasks found
      </h3>
      <p className="mt-1.5 max-w-sm text-sm text-zinc-600">
        Try adjusting your search query or clearing your active status and priority filters.
      </p>
      <button
        type="button"
        onClick={onResetFilters}
        className="mt-5 inline-flex items-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 whitespace-nowrap"
      >
        Reset Filters
      </button>
    </div>
  );
}
