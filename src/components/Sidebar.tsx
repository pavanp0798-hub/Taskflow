import {
  CheckCircle2,
  CircleDot,
  Flag,
  LayoutList,
  X,
} from 'lucide-react';
import { PriorityFilter, StatusFilter, Task, TaskStats } from '../types/task';

interface SidebarProps {
  stats: TaskStats;
  tasks: Task[];
  statusFilter: StatusFilter;
  priorityFilter: PriorityFilter;
  onSelectStatus: (status: StatusFilter) => void;
  onSelectPriority: (priority: PriorityFilter) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  stats,
  tasks,
  statusFilter,
  priorityFilter,
  onSelectStatus,
  onSelectPriority,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const highCount = tasks.filter((t) => t.priority === 'high').length;
  const mediumCount = tasks.filter((t) => t.priority === 'medium').length;
  const lowCount = tasks.filter((t) => t.priority === 'low').length;

  const statusItems: {
    id: StatusFilter;
    label: string;
    count: number;
    icon: typeof LayoutList;
  }[] = [
    { id: 'all', label: 'All Tasks', count: stats.total, icon: LayoutList },
    { id: 'pending', label: 'Pending', count: stats.pending, icon: CircleDot },
    { id: 'completed', label: 'Completed', count: stats.completed, icon: CheckCircle2 },
  ];

  const priorityItems: {
    id: PriorityFilter;
    label: string;
    count: number;
    accentClass: string;
  }[] = [
    { id: 'all', label: 'All Priorities', count: stats.total, accentClass: 'text-zinc-500' },
    { id: 'high', label: 'High Priority', count: highCount, accentClass: 'text-red-600' },
    { id: 'medium', label: 'Medium Priority', count: mediumCount, accentClass: 'text-amber-600' },
    { id: 'low', label: 'Low Priority', count: lowCount, accentClass: 'text-zinc-500' },
  ];

  const handleStatusClick = (status: StatusFilter) => {
    onSelectStatus(status);
    onCloseMobile();
  };

  const handlePriorityClick = (priority: PriorityFilter) => {
    onSelectPriority(priority);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white border-r border-zinc-200">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between px-6 border-b border-zinc-200 shrink-0">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleStatusClick('all');
            handlePriorityClick('all');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-md"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-700 text-white"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-zinc-900">
            TaskFlow
          </span>
        </a>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Sections */}
      <nav aria-label="Task views" className="flex-1 overflow-y-auto px-4 py-6 space-y-7">
        <div>
          <p className="px-3 mb-2 text-xs font-medium text-zinc-500">
            Views
          </p>
          <ul className="space-y-1">
            {statusItems.map((item) => {
              const Icon = item.icon;
              const active = statusFilter === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleStatusClick(item.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 whitespace-nowrap ${
                      active
                        ? 'bg-violet-50 text-violet-800'
                        : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-violet-700' : 'text-zinc-400'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span
                      className={`text-xs font-mono tabular-nums shrink-0 ${
                        active ? 'text-violet-700 font-semibold' : 'text-zinc-500'
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="px-3 mb-2 text-xs font-medium text-zinc-500">
            Priority
          </p>
          <ul className="space-y-1">
            {priorityItems.map((item) => {
              const active = priorityFilter === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handlePriorityClick(item.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 whitespace-nowrap ${
                      active
                        ? 'bg-violet-50 text-violet-800'
                        : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Flag
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-violet-700' : item.accentClass
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span
                      className={`text-xs font-mono tabular-nums shrink-0 ${
                        active ? 'text-violet-700 font-semibold' : 'text-zinc-500'
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Progress Summary */}
      <div className="p-5 border-t border-zinc-200 bg-zinc-50/60">
        <div className="flex items-center justify-between text-xs font-medium text-zinc-700 mb-2">
          <span>Completion progress</span>
          <span className="font-mono tabular-nums text-violet-700">
            {completionRate}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Task completion progress"
          className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200"
        >
          <div
            className="h-full bg-violet-700 transition-all duration-200 ease-out"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <p className="mt-2.5 text-xs text-zinc-500 tabular-nums">
          {stats.completed} of {stats.total} tasks completed
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-zinc-950/35 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
