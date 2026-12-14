import { Link } from 'react-router-dom'
import BadgeCategoria from '../ui/BadgeCategoria.jsx'
import { estiloCategoria, formatoDuracion, plural } from '../../utils/formato.js'

export default function EntrenamientoCard({ entrenamiento, enPlan = false }) {
  const { id, titulo, categoria, nivel, duracionMin, descripcion, cantidadEjercicios } = entrenamiento
  return (
    <article data-testid="entrenamiento-card" className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <span aria-hidden="true" className={`h-1.5 ${estiloCategoria(categoria).barra}`} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <BadgeCategoria categoria={categoria} />
          {enPlan && <span className="text-xs font-semibold text-lima-oscuro">✓ En tu plan</span>}
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug">
          <Link to={`/entrenamientos/${id}`} className="after:absolute after:inset-0">{titulo}</Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-zinc-600">{descripcion}</p>
        <dl className="mt-auto flex gap-4 pt-5 text-sm">
          <div><dt className="sr-only">Duración</dt><dd className="font-semibold">⏱ {formatoDuracion(duracionMin)}</dd></div>
          <div><dt className="sr-only">Nivel</dt><dd className="text-zinc-600">{nivel}</dd></div>
          <div><dt className="sr-only">Ejercicios</dt><dd className="text-zinc-600">{plural(cantidadEjercicios, 'ejercicio')}</dd></div>
        </dl>
      </div>
    </article>
  )
}
