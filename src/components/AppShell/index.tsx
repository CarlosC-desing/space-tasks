import type { ReactNode } from 'react'

export function AppShell(props: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-wy-bg text-green-200 wy-scanlines">
      <div className="min-h-dvh wy-grid">
        <div className="mx-auto w-full max-w-5xl px-4 py-10">{props.children}</div>
      </div>
    </div>
  )
}

