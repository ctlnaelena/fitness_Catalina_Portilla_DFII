// Utilidades compartidas por las pruebas.
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { PlanProvider, CLAVE_STORAGE } from '../context/PlanContext.jsx'
import Rutas from '../Rutas.jsx'

const future = { v7_startTransition: true, v7_relativeSplatPath: true }

// Muestra la ruta actual para poder verificar la navegación.
function RutaActual() {
  const { pathname, search } = useLocation()
  return <output data-testid="ruta-actual">{pathname + search}</output>
}

/** Renderiza la app completa (rutas + contexto) en una ruta inicial. */
export function renderApp(ruta = '/') {
  const user = userEvent.setup()
  const utils = render(
    <PlanProvider>
      <MemoryRouter initialEntries={[ruta]} future={future}>
        <Rutas />
        <RutaActual />
      </MemoryRouter>
    </PlanProvider>,
  )
  return { user, ...utils }
}

/** Renderiza un componente suelto con router y contexto. */
export function renderConProveedores(ui, { ruta = '/', path = '*' } = {}) {
  const user = userEvent.setup()
  const utils = render(
    <PlanProvider>
      <MemoryRouter initialEntries={[ruta]} future={future}>
        <Routes>
          <Route path={path} element={ui} />
        </Routes>
        <RutaActual />
      </MemoryRouter>
    </PlanProvider>,
  )
  return { user, ...utils }
}

/** Precarga un plan en localStorage antes de renderizar. */
export function precargarPlan(plan) {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(plan))
}

export const itemPlan = (sobrescribir = {}) => ({
  id: 'hiit-tabata',
  titulo: 'HIIT Tabata 20/10',
  categoria: 'HIIT',
  duracionMin: 20,
  caloriasTotales: 230,
  sesiones: [],
  ...sobrescribir,
})
