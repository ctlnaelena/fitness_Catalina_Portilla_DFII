import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Entrenamientos from './pages/Entrenamientos.jsx'
import EntrenamientoDetalle from './pages/EntrenamientoDetalle.jsx'
import MiPlan from './pages/MiPlan.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'

// Separado de App para poder probar las rutas con MemoryRouter.
export default function Rutas() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Entrenamientos />} />
        <Route path="entrenamientos/:id" element={<EntrenamientoDetalle />} />
        <Route path="mi-plan" element={<MiPlan />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}
