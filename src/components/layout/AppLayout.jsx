import { Outlet } from 'react-router-dom'
import Topbar from './Topbar'
import Sidebar from '../navigation/Sidebar'
import MobileNav from '../navigation/MobileNav'

function AppLayout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-content-shell">
        <Topbar />
        <main className="app-main" aria-label="MicheLife content">
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  )
}

export default AppLayout
