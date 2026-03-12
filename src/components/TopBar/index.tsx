import { Activity, Cpu, Shield } from 'lucide-react'

export function TopBar(props: { taskCount: number }) {
  return (
    <div className="relative z-[2] mb-6 border border-green-500/25 bg-wy-panel/70 p-4 shadow-neon backdrop-blur">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-green-300">
            <Shield className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs tracking-[0.24em]">WEYLAND-YUTANI // OPERATIONS</span>
          </div>
          <h1 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-green-200">
            Space Task Tracker
          </h1>
          <p className="mt-1 text-sm text-green-200/70">Interfaz industrial mínima para misiones técnicas.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 border border-green-500/20 bg-black/40 px-3 py-2 text-xs text-green-200/80">
            <Cpu className="h-4 w-4 text-green-400/80" aria-hidden="true" />
            <span className="tracking-[0.18em]">NODE: LV-426</span>
          </div>
          <div className="flex items-center gap-2 border border-green-500/20 bg-black/40 px-3 py-2 text-xs text-green-200/80">
            <Activity className="h-4 w-4 text-green-400/80" aria-hidden="true" />
            <span className="tracking-[0.18em]">TASKS: {props.taskCount}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

