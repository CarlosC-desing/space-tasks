import { Trash2 } from 'lucide-react'
import type { Task } from '../../hooks/useTasks'

function priorityClasses(priority: Task['priority']) {
  switch (priority) {
    case 'High':
      return 'border-red-400/40 bg-red-400/10 text-red-200'
    case 'Low':
      return 'border-sky-300/35 bg-sky-300/10 text-sky-200'
    default:
      return 'border-amber-300/40 bg-amber-300/10 text-amber-200'
  }
}

function formatTimestamp(ms: number) {
  const d = new Date(ms)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const min = String(d.getMinutes()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`
}

export function TaskRow(props: { task: Task; onDelete: (id: string) => void }) {
  const { task } = props
  return (
    <div className="grid gap-3 px-4 py-4 md:grid-cols-[1fr_140px_170px_120px] md:items-center">
      <div className="min-w-0">
        <div className="text-[11px] tracking-[0.2em] text-green-200/45">TASK-ID: {task.id.slice(0, 8)}</div>
        <div className="mt-1 truncate text-sm font-semibold tracking-wide text-green-100">{task.title}</div>
      </div>

      <div className="flex md:justify-center">
        <span
          className={[
            'inline-flex items-center border px-2 py-1 text-[11px] font-semibold tracking-[0.18em]',
            priorityClasses(task.priority),
          ].join(' ')}
        >
          {task.priority.toUpperCase()}
        </span>
      </div>

      <div className="text-[11px] tracking-[0.18em] text-green-200/55 md:text-center">
        {formatTimestamp(task.createdAt)}
      </div>

      <div className="flex md:justify-end">
        <button
          type="button"
          onClick={() => props.onDelete(task.id)}
          className="inline-flex items-center gap-2 border border-green-500/20 bg-black/30 px-3 py-2 text-xs tracking-[0.18em] text-green-200/75 outline-none transition hover:border-green-400/50 hover:bg-black/45"
        >
          <Trash2 className="h-4 w-4 text-green-300/70" aria-hidden="true" />
          ABORT
        </button>
      </div>
    </div>
  )
}

