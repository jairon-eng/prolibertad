import { NavLink } from 'react-router-dom'
import { modules } from '../../data/modules'

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <NavLink className="brand" to="/" aria-label="MicheLife home">
        <span className="brand-mark">M</span>
        <span className="brand-copy">
          <strong>MicheLife</strong>
          <small>Identity Hub</small>
        </span>
      </NavLink>

      <nav className="sidebar-nav">
        {modules.map((module) => (
          <NavLink
            key={module.id}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            to={module.path}
            end={module.path === '/'}
          >
            <span className="nav-icon" aria-hidden="true">
              {module.label.charAt(0)}
            </span>
            <span>{module.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
