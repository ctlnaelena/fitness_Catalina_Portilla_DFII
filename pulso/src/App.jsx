import { HashRouter } from 'react-router-dom'
import { PlanProvider } from './context/PlanContext.jsx'
import Rutas from './Rutas.jsx'

// HashRouter: en GitHub Pages las rutas /#/... nunca dan 404 al recargar.
export default function App() {
  return (
    <PlanProvider>
      <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Rutas />
      </HashRouter>
    </PlanProvider>
  )
}
