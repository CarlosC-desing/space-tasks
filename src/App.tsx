import { Trash2 } from 'lucide-react'
import { AppShell } from './components/AppShell'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { TopBar } from './components/TopBar'
import { useTasks } from './hooks/useTasks'

function App() {
  const { tasks, addTask, removeTask, clearAll } = useTasks()

  return (
    <AppShell>
      <TopBar taskCount={tasks.length} />

      <div className="grid gap-4">
        <TaskForm onCreate={addTask} />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs tracking-[0.22em] text-green-200/60">
            STATUS: <span className="text-green-200/85">OPERATIONAL</span>
          </div>
          <button
            type="button"
            onClick={clearAll}
            disabled={tasks.length === 0}
            className="inline-flex items-center justify-center gap-2 border border-green-500/20 bg-black/30 px-3 py-2 text-xs tracking-[0.18em] text-green-200/75 outline-none transition hover:border-green-400/50 hover:bg-black/45 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 className="h-4 w-4 text-green-300/70" aria-hidden="true" />
            CLEAR ALL
          </button>
        </div>

        <TaskList tasks={tasks} onDelete={removeTask} />
      </div>
    </AppShell>
  )
}

export default App
