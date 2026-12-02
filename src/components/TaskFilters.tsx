import { ArrowUpDown, Search, X } from 'lucide-react';
import {
  PriorityFilter,
  SortOption,
  StatusFilter,
  TaskStats,
} from '../types/task';

interface TaskFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  priorityFilter: PriorityFilter;
  onPriorityChange: (priority: PriorityFilter) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  stats: TaskStats;
}

export function TaskFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  sortBy,
  onSortChange,
  stats,
}: TaskFiltersProps) {
  const statusTabs: { id: StatusFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: stats.total },
    { id: 'pending', label: 'Pending', count: stats.pending },
    { id: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      {/* Search by title */}
      <div className="relative flex-1 max-w-md">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks by title..."
          aria-label="Search tasks by title"
          className="w-full min-h-[42px] rounded-lg border border-zinc-200 bg-white pl-10 pr-9 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Status Segmented Tabs + Priority & Sort */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div
          role="tablist"
          aria-label="Filter tasks by status"
          className="inline-flex items-center rounded-lg bg-zinc-100 p-1 border border-zinc-200/70"
        >
          {statusTabs.map((tab) => {
            const isActive = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onStatusChange(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 whitespace-nowrap shrink-0 min-h-[32px] ${
                  isActive
                    ? 'bg-white text-violet-800 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono tabular-nums ${
                    isActive ? 'text-violet-700' : 'text-zinc-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <select
          aria-label="Filter by priority"
          value={priorityFilter}
          onChange={(e) => onPriorityChange(e.target.value as PriorityFilter)}
          className="min-h-[42px] rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 cursor-pointer"
        >
          <option value="all">All Priorities</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        <div className="relative flex items-center">
          <ArrowUpDown
            aria-hidden="true"
            className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-400"
          />
          <select
            aria-label="Sort tasks"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="min-h-[42px] rounded-lg border border-zinc-200 bg-white pl-8 pr-3 py-2 text-xs font-medium text-zinc-700 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 cursor-pointer"
          >
            <option value="newest">Sort: Newest</option>
            <option value="dueDate">Sort: Due Date</option>
            <option value="priority">Sort: Priority</option>
          </select>
        </div>
      </div>
    </div>
  );
}
