import { AlertTriangle } from 'lucide-react'
import type { Task } from '../../hooks/useTasks'
import { TaskRow } from '../TaskRow'

export function TaskList(props: { tasks: Task[]; onDelete: (id: string) => void }) {
  return (
    <div className="relative z-[2] border border-green-500/20 bg-black/40">
      <div className="flex items-center justify-between gap-3 border-b border-green-500/15 px-4 py-3">
        <div className="text-xs tracking-[0.24em] text-green-200/70">MISSION PANEL</div>
        <div className="text-[11px] tracking-[0.18em] text-green-200/50">SORT: PRIORITY → TIME</div>
      </div>

      {props.tasks.length === 0 ? (
        <div className="p-6">
          <div className="flex items-start gap-3 border border-green-500/15 bg-black/30 p-4 text-green-200/70">
            <AlertTriangle className="mt-0.5 h-4 w-4 text-green-400/70" aria-hidden="true" />
            <div>
              <div className="text-xs tracking-[0.22em] text-green-200/80">NO RECORDS</div>
              <p className="mt-2 text-sm text-green-200/60">
                No hay tareas registradas. Crea una misión arriba para iniciar el tracking.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-green-500/10">
          {props.tasks.map((t) => (
            <li key={t.id}>
              <TaskRow task={t} onDelete={props.onDelete} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

