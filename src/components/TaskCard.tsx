import { Calendar, Check, Flag, Pencil, Trash2 } from 'lucide-react';
import { Task } from '../types/task';
import { getDueDateStatus, PRIORITY_META } from '../utils/storage';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export function TaskCard({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const priorityMeta = PRIORITY_META[task.priority];
  const dueStatus = getDueDateStatus(task.dueDate, task.completed);

  const dueToneClass =
    dueStatus.tone === 'overdue'
      ? 'text-red-600 font-medium'
      : dueStatus.tone === 'today'
      ? 'text-amber-600 font-medium'
      : 'text-zinc-500';

  return (
    <article
      className={`group rounded-xl border p-5 transition-colors duration-150 ${
        task.completed
          ? 'border-zinc-200/80 bg-zinc-50/70'
          : 'border-zinc-200 bg-white hover:border-violet-300'
      }`}
    >
      <div className="flex items-start gap-3.5">
        {/* Completion Checkbox (44px accessible touch target) */}
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-pressed={task.completed}
          aria-label={
            task.completed
              ? `Mark "${task.title}" as pending`
              : `Mark "${task.title}" as completed`
          }
          className="flex h-11 w-11 -m-3 mt-[-10px] shrink-0 items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-md border transition-colors duration-150 ${
              task.completed
                ? 'border-violet-700 bg-violet-700 text-white'
                : 'border-zinc-300 bg-white group-hover:border-violet-500'
            }`}
          >
            {task.completed && <Check className="h-3.5 w-3.5 stroke-[2.6]" />}
          </span>
        </button>

        {/* Task Content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`font-display text-base font-semibold leading-snug break-words ${
                task.completed ? 'line-through text-zinc-400' : 'text-zinc-900'
              }`}
            >
              {task.title}
            </h3>

            {/* Card Actions */}
            <div className="flex items-center gap-1 -mt-1.5 -mr-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onEdit(task)}
                aria-label={`Edit "${task.title}"`}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-500 hover:bg-violet-50 hover:text-violet-700 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(task)}
                aria-label={`Delete "${task.title}"`}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-500 hover:bg-red-50 hover:text-red-600 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {task.description && (
            <p
              className={`mt-1.5 text-sm leading-relaxed break-words ${
                task.completed ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Unboxed Metadata Row with typographic separators */}
          <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 font-medium ${
                task.completed ? 'text-zinc-400' : priorityMeta.textClass
              }`}
            >
              <Flag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{priorityMeta.label}</span>
            </span>

            <span className="text-zinc-300" aria-hidden="true">
              ·
            </span>

            <span
              className={`inline-flex items-center gap-1.5 tabular-nums ${
                task.completed ? 'text-zinc-400' : dueToneClass
              }`}
            >
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{dueStatus.label}</span>
            </span>

            <span className="text-zinc-300" aria-hidden="true">
              ·
            </span>

            <span
              className={`font-medium ${
                task.completed ? 'text-emerald-700' : 'text-violet-700'
              }`}
            >
              {task.completed ? 'Completed' : 'Pending'}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
