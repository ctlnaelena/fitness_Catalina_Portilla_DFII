import { Link } from 'react-router-dom'
import { useMiPlan } from '../context/PlanContext.jsx'
import BadgeCategoria from '../components/ui/BadgeCategoria.jsx'
import Estadistica from '../components/ui/Estadistica.jsx'
import { SinResultados } from '../components/ui/Estados.jsx'
import { formatoDuracion, formatoFecha, plural } from '../utils/formato.js'

export default function MiPlan() {
  const { plan, resumen, registrarSesion, quitar, vaciar } = useMiPlan()

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold sm:text-4xl">Mi plan</h1>
          <p className="mt-1 text-zinc-600">Tus entrenamientos y las sesiones que has completado.</p>
        </div>
        {plan.length > 0 && (
          <button type="button" onClick={vaciar} className="text-sm font-semibold text-red-700 hover:underline">Vaciar plan</button>
        )}
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Resumen del plan">
        <Estadistica valor={resumen.entrenamientos} etiqueta="Entrenamientos" />
        <Estadistica valor={resumen.sesiones} etiqueta="Sesiones" />
        <Estadistica valor={formatoDuracion(resumen.minutos)} etiqueta="Tiempo entrenado" />
        <Estadistica valor={`${resumen.calorias} kcal`} etiqueta="Calorías quemadas" />
      </dl>

      <div className="mt-8">
        {plan.length === 0 ? (
          <SinResultados titulo="Tu plan está vacío">
            <p>Agrega entrenamientos desde el listado para empezar a registrar sesiones.</p>
            <Link to="/" className="mt-4 inline-block rounded-full bg-zinc-900 px-5 py-2.5 font-semibold text-white">Ver entrenamientos</Link>
          </SinResultados>
        ) : (
          <ul className="space-y-3" aria-label="Entrenamientos del plan">
            {plan.map((p) => {
              const ultima = p.sesiones.at(-1)
              return (
                <li key={p.id} data-testid="item-plan" className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center">
                  <div className="flex-1">
                    <BadgeCategoria categoria={p.categoria} />
                    <h2 className="mt-2 text-lg font-bold">
                      <Link to={`/entrenamientos/${p.id}`} className="hover:underline">{p.titulo}</Link>
                    </h2>
                    <p className="text-sm text-zinc-500">
                      {formatoDuracion(p.duracionMin)} · {plural(p.sesiones.length, 'sesión', 'sesiones')}
                      {ultima && ` · última: ${formatoFecha(ultima)}`}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => registrarSesion(p.id)} aria-label={`Registrar sesión de ${p.titulo}`} className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700">
                      + Sesión
                    </button>
                    <button type="button" onClick={() => quitar(p.id)} aria-label={`Quitar ${p.titulo}`} className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold hover:border-red-400 hover:text-red-700">
                      Quitar
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
