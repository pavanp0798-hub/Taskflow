export type Priority = 'high' | 'medium' | 'low';

export type StatusFilter = 'all' | 'pending' | 'completed';

export type PriorityFilter = 'all' | Priority;

export type SortOption = 'newest' | 'dueDate' | 'priority';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string; // YYYY-MM-DD or empty string
  completed: boolean;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}

export interface TaskFormData {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
}

export interface TaskStats {
  total: number;
  pending: number;
  completed: number;
}
