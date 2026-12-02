import { useEffect, useMemo, useState } from 'react';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { EmptyState } from './components/EmptyState';
import { Sidebar } from './components/Sidebar';
import { StatsBar } from './components/StatsBar';
import { TaskCard } from './components/TaskCard';
import { TaskFilters } from './components/TaskFilters';
import { TaskModal } from './components/TaskModal';
import { TopBar } from './components/TopBar';
import {
  PriorityFilter,
  SortOption,
  StatusFilter,
  Task,
  TaskFormData,
  TaskStats,
} from './types/task';
import {
  createTaskId,
  loadTasks,
  PRIORITY_ORDER,
  saveTasks,
} from './utils/storage';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const stats: TaskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    return {
      total,
      pending: total - completed,
      completed,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matching = tasks.filter((task) => {
      if (statusFilter === 'pending' && task.completed) return false;
      if (statusFilter === 'completed' && !task.completed) return false;
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) {
        return false;
      }
      if (query && !task.title.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });

    return [...matching].sort((a, b) => {
      if (sortBy === 'dueDate') {
        if (!a.dueDate && !b.dueDate) {
          return b.createdAt.localeCompare(a.createdAt);
        }
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        const dateCompare = a.dueDate.localeCompare(b.dueDate);
        if (dateCompare !== 0) return dateCompare;
        return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      }

      if (sortBy === 'priority') {
        const prioCompare =
          PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
        if (prioCompare !== 0) return prioCompare;
        if (a.dueDate && b.dueDate) {
          return a.dueDate.localeCompare(b.dueDate);
        }
        return b.createdAt.localeCompare(a.createdAt);
      }

      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [tasks, searchQuery, statusFilter, priorityFilter, sortBy]);

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = (data: TaskFormData) => {
    const now = new Date().toISOString();

    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id
            ? {
                ...task,
                title: data.title,
                description: data.description,
                priority: data.priority,
                dueDate: data.dueDate,
                updatedAt: now,
              }
            : task
        )
      );
    } else {
      const newTask: Task = {
        id: createTaskId(),
        title: data.title,
        description: data.description,
        priority: data.priority,
        dueDate: data.dueDate,
        completed: false,
        createdAt: now,
        updatedAt: now,
      };
      setTasks((prev) => [newTask, ...prev]);
    }

    handleCloseTaskModal();
  };

  const handleToggleComplete = (id: string) => {
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed, updatedAt: now }
          : task
      )
    );
  };

  const handleConfirmDelete = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    setDeletingTask(null);
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('all');
  };

  return (
    <div id="top" className="min-h-screen flex bg-[#faf9fd] text-zinc-900">
      <Sidebar
        stats={stats}
        tasks={tasks}
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        onSelectStatus={setStatusFilter}
        onSelectPriority={setPriorityFilter}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onCreateTask={handleOpenCreateModal}
        />

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          {/* Page Heading */}
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 text-balance">
                Task Dashboard
              </h1>
              <p className="mt-1 text-sm text-zinc-600">
                Organize priorities, track due dates, and keep daily work moving forward.
              </p>
            </div>
          </div>

          {/* Total, Pending, Completed Statistics */}
          <StatsBar stats={stats} />

          {/* Search & Filters */}
          <TaskFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            priorityFilter={priorityFilter}
            onPriorityChange={setPriorityFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            stats={stats}
          />

          {/* Task List Section */}
          <section aria-label="Task list" className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-zinc-500 tabular-nums">
                Showing {filteredTasks.length} of {stats.total}{' '}
                {stats.total === 1 ? 'task' : 'tasks'}
              </p>

              {stats.completed > 0 && statusFilter !== 'pending' && (
                <button
                  type="button"
                  onClick={handleClearCompleted}
                  className="text-xs font-medium text-zinc-500 hover:text-red-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded px-1.5 py-1 whitespace-nowrap"
                >
                  Clear completed ({stats.completed})
                </button>
              )}
            </div>

            {filteredTasks.length > 0 ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onEdit={handleOpenEditModal}
                    onDelete={setDeletingTask}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                hasAnyTasks={tasks.length > 0}
                onCreateTask={handleOpenCreateModal}
                onResetFilters={handleResetFilters}
              />
            )}
          </section>
        </main>
      </div>

      {/* Add / Edit Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        editingTask={editingTask}
        onClose={handleCloseTaskModal}
        onSubmit={handleSaveTask}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        task={deletingTask}
        onCancel={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
