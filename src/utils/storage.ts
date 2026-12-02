import { Priority, Task } from '../types/task';

const STORAGE_KEY = 'taskflow_tasks_v1';

function toLocalISODate(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getStarterTasks(): Task[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'task-seed-1',
      title: 'Finalize Q4 product roadmap presentation',
      description: 'Consolidate engineering milestones, design deliverables, and customer feedback highlights into the executive slide deck.',
      priority: 'high',
      dueDate: toLocalISODate(1),
      completed: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'task-seed-2',
      title: 'Review mobile navigation accessibility audit',
      description: 'Verify focus ring contrast, keyboard tab order, and 44px touch targets across iOS and Android viewports.',
      priority: 'medium',
      dueDate: toLocalISODate(2),
      completed: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'task-seed-3',
      title: 'Prepare weekly team sync agenda',
      description: 'Collect blockers from design and frontend leads and organize discussion topics for Thursday morning.',
      priority: 'low',
      dueDate: toLocalISODate(4),
      completed: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'task-seed-4',
      title: 'Update API authentication rate-limit docs',
      description: 'Document the updated token refresh intervals and error response schemas in the developer portal.',
      priority: 'medium',
      dueDate: toLocalISODate(-1),
      completed: true,
      createdAt: now,
      updatedAt: now,
    },
  ];
}

export function loadTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const initial = getStarterTasks();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is Task =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.title === 'string'
    );
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getTodayDateString(): string {
  return toLocalISODate(0);
}

export function getDueDateStatus(
  dueDate: string,
  completed: boolean
): { label: string; tone: 'overdue' | 'today' | 'upcoming' | 'none' } {
  if (!dueDate) {
    return { label: 'No due date', tone: 'none' };
  }

  const [year, month, day] = dueDate.split('-').map(Number);
  if (!year || !month || !day) {
    return { label: dueDate, tone: 'upcoming' };
  }

  const formatted = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: year !== new Date().getFullYear() ? 'numeric' : undefined,
  }).format(new Date(year, month - 1, day));

  if (completed) {
    return { label: formatted, tone: 'upcoming' };
  }

  const todayStr = getTodayDateString();
  if (dueDate < todayStr) {
    return { label: `${formatted} (Overdue)`, tone: 'overdue' };
  }
  if (dueDate === todayStr) {
    return { label: `${formatted} (Today)`, tone: 'today' };
  }
  return { label: formatted, tone: 'upcoming' };
}

export const PRIORITY_ORDER: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export const PRIORITY_META: Record<
  Priority,
  { label: string; textClass: string; iconClass: string }
> = {
  high: {
    label: 'High priority',
    textClass: 'text-red-600',
    iconClass: 'text-red-600',
  },
  medium: {
    label: 'Medium priority',
    textClass: 'text-amber-600',
    iconClass: 'text-amber-600',
  },
  low: {
    label: 'Low priority',
    textClass: 'text-slate-600',
    iconClass: 'text-slate-500',
  },
};
