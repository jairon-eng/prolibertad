import { modules } from '../../data/modules'
import { useAppStore } from '../../store/useAppStore'

function Topbar() {
  const activeModuleId = useAppStore((state) => state.activeModuleId)
  const activeModule = modules.find((module) => module.id === activeModuleId) ?? modules[0]

  return (
    <header className="topbar">
      <div className="topbar-title">
        <p className="eyebrow">Active module</p>
        <h1>{activeModule.label}</h1>
      </div>
      <div className="topbar-status" aria-label="Current workspace">
        <span className="status-dot" aria-hidden="true" />
        <span>MicheLife OS</span>
      </div>
    </header>
  )
}

export default Topbar
