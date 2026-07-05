import { modules } from '../../data/modules'
import { useAppStore } from '../../store/useAppStore'

function Topbar() {
  const activeModuleId = useAppStore((state) => state.activeModuleId)
  const activeModule = modules.find((module) => module.id === activeModuleId) ?? modules[0]

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">MicheLife</p>
        <h1>{activeModule.label}</h1>
      </div>
      <div className="topbar-status" aria-label="Current workspace">
        <span className="status-dot" aria-hidden="true" />
        <span>Life OS</span>
      </div>
    </header>
  )
}

export default Topbar
