import { useEffect, useMemo, useState } from 'react'

export type Priority = 'Low' | 'Medium' | 'High'

export type Task = {
  id: string
  title: string
  priority: Priority
  createdAt: number
}

const STORAGE_KEY = 'space-tasks.v1'

function safeParseTasks(raw: string | null): Task[] {
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((t) => t && typeof t === 'object')
      .map((t) => t as Partial<Task>)
      .filter((t) => typeof t.id === 'string' && typeof t.title === 'string' && typeof t.createdAt === 'number')
      .map((t) => ({
        id: t.id as string,
        title: (t.title as string).slice(0, 200),
        priority: (t.priority === 'High' || t.priority === 'Medium' || t.priority === 'Low'
          ? t.priority
          : 'Medium') as Priority,
        createdAt: t.createdAt as number,
      }))
  } catch {
    return []
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => safeParseTasks(localStorage.getItem(STORAGE_KEY)))

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const sortedTasks = useMemo(() => {
    const weight: Record<Priority, number> = { High: 3, Medium: 2, Low: 1 }
    return [...tasks].sort((a, b) => {
      const byPriority = weight[b.priority] - weight[a.priority]
      if (byPriority !== 0) return byPriority
      return b.createdAt - a.createdAt
    })
  }, [tasks])

  function addTask(input: { title: string; priority: Priority }) {
    const title = input.title.trim()
    if (!title) return
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      priority: input.priority,
      createdAt: Date.now(),
    }
    setTasks((prev) => [task, ...prev])
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  function clearAll() {
    setTasks([])
  }

  return { tasks: sortedTasks, addTask, removeTask, clearAll }
}

