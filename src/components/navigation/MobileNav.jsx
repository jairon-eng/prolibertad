import { NavLink } from 'react-router-dom'
import { modules } from '../../data/modules'

function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Mobile primary navigation">
      {modules.map((module) => (
        <NavLink
          key={module.id}
          className={({ isActive }) => `mobile-nav-item${isActive ? ' active' : ''}`}
          to={module.path}
          end={module.path === '/'}
        >
          <span className="mobile-nav-icon" aria-hidden="true">
            {module.label.charAt(0)}
          </span>
          <span>{module.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default MobileNav
