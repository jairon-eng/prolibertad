import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { modules } from '../data/modules'
import { useAppStore } from '../store/useAppStore'

function HomePage() {
  return (
    <main>
      <h1>MicheLife</h1>
      <p>Home</p>
    </main>
  )
}

function ModulePlaceholder({ module }) {
  return (
    <main>
      <h1>{module.label}</h1>
      <p>{module.label} placeholder</p>
    </main>
  )
}

function NotFoundPage() {
  return (
    <main>
      <h1>404</h1>
      <p>Page not found</p>
    </main>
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
    </Routes>
  )
}

export default AppRouter
