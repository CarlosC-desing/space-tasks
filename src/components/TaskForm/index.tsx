import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import type { Priority } from '../../hooks/useTasks'

export function TaskForm(props: { onCreate: (input: { title: string; priority: Priority }) => void }) {
  const titleId = useId()
  const priorityId = useId()
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('Medium')

  function submit() {
    props.onCreate({ title, priority })
    setTitle('')
  }

  return (
    <div className="relative z-[2] border border-green-500/20 bg-black/40 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="text-xs tracking-[0.24em] text-green-200/70">NEW MISSION RECORD</div>
        <div className="text-[11px] tracking-[0.18em] text-green-200/50">AUTO-SAVE: LOCAL</div>
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_180px_160px]">
        <div className="grid gap-1">
          <label htmlFor={titleId} className="text-xs tracking-[0.18em] text-green-200/70">
            TITLE
          </label>
          <input
            id={titleId}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Calibrate reactor coolant loop"
            className="h-11 w-full border border-green-500/25 bg-black/60 px-3 text-sm text-green-100 outline-none placeholder:text-green-200/30 focus:border-green-400/70"
          />
        </div>

        <div className="grid gap-1">
          <label htmlFor={priorityId} className="text-xs tracking-[0.18em] text-green-200/70">
            PRIORITY
          </label>
          <select
            id={priorityId}
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="h-11 w-full border border-green-500/25 bg-black/60 px-3 text-sm text-green-100 outline-none focus:border-green-400/70"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="grid content-end">
          <button
            type="button"
            onClick={submit}
            disabled={!title.trim()}
            className="inline-flex h-11 items-center justify-center gap-2 border border-green-400/40 bg-green-400/10 px-3 text-sm font-semibold tracking-wide text-green-200 shadow-neon outline-none transition hover:bg-green-400/15 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            ADD TASK
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-green-200/55">
        <span className="tracking-[0.16em]">FORMAT: TITLE + PRIORITY</span>
        <span className="tracking-[0.16em]">SECURITY LEVEL: INTERNAL</span>
      </div>
    </div>
  )
}

