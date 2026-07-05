import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout'
import { modules } from '../data/modules'
import { useAppStore } from '../store/useAppStore'
import '../App.css'

function HomePage() {
  return (
    <section className="page-card">
      <p className="eyebrow">Welcome back</p>
      <h2>MicheLife home</h2>
      <p>Choose a module from the navigation to open your workspace.</p>
    </section>
  )
}

function ModulePlaceholder({ module }) {
  return (
    <section className="page-card">
      <p className="eyebrow">Module</p>
      <h2>{module.label}</h2>
      <p>{module.label} placeholder</p>
    </section>
  )
}

function NotFoundPage() {
  return (
    <section className="page-card">
      <p className="eyebrow">404</p>
      <h2>Page not found</h2>
      <p>Use the navigation to return to a MicheLife module.</p>
    </section>
  )
}

function ModuleRoute({ module, children }) {
  const setActiveModuleId = useAppStore((state) => state.setActiveModuleId)

  useEffect(() => {
    setActiveModuleId(module?.id ?? null)
  }, [module?.id, setActiveModuleId])

  return children
}

function AppRouter() {
  const homeModule = modules.find((module) => module.id === 'home')
  const featureModules = modules.filter((module) => module.id !== 'home')

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          path={homeModule.path}
          element={(
            <ModuleRoute module={homeModule}>
              <HomePage />
            </ModuleRoute>
          )}
        />
        {featureModules.map((module) => (
          <Route
            key={module.id}
            path={module.path}
            element={(
              <ModuleRoute module={module}>
                <ModulePlaceholder module={module} />
              </ModuleRoute>
            )}
          />
        ))}
        <Route
          path="*"
          element={(
            <ModuleRoute module={null}>
              <NotFoundPage />
            </ModuleRoute>
          )}
        />
      </Route>
    </Routes>
  )
}

export default AppRouter
