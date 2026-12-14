import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useMiPlan } from '../../context/PlanContext.jsx'
import Logo from './Logo.jsx'

const claseEnlace = ({ isActive }) =>
  `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
    isActive ? 'bg-lima text-zinc-900' : 'text-zinc-300 hover:bg-white/10 hover:text-white'
  }`

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const { resumen } = useMiPlan()
  const { pathname } = useLocation()

  useEffect(() => setAbierto(false), [pathname])

  const enlaces = (
    <>
      <li>
        <NavLink to="/" end className={claseEnlace}>Entrenamientos</NavLink>
      </li>
      <li>
        <NavLink to="/mi-plan" className={claseEnlace}>
          Mi plan
          {resumen.entrenamientos > 0 && (
            <span data-testid="contador-plan" className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs text-zinc-900">
              {resumen.entrenamientos}
            </span>
          )}
        </NavLink>
      </li>
    </>
  )

  return (
    <header className="sticky top-0 z-40 bg-zinc-900 text-white">
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" aria-label="Pulso, ir al inicio"><Logo /></Link>
        <ul className="hidden items-center gap-1 sm:flex">{enlaces}</ul>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10 sm:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto((v) => !v)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {abierto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {abierto && (
        <ul id="menu-movil" className="space-y-1 border-t border-white/10 px-4 py-3 sm:hidden">{enlaces}</ul>
      )}
    </header>
  )
}
