import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDetalleEntrenamiento } from '../hooks/useEntrenamientos.js'
import { useMiPlan } from '../context/PlanContext.jsx'
import BadgeCategoria from '../components/ui/BadgeCategoria.jsx'
import Estadistica from '../components/ui/Estadistica.jsx'
import { Cargando, MensajeError } from '../components/ui/Estados.jsx'
import ListaEjercicios from '../components/entrenamientos/ListaEjercicios.jsx'
import { formatoDuracion, plural } from '../utils/formato.js'
import NoEncontrado from './NoEncontrado.jsx'

export default function EntrenamientoDetalle() {
  const { id } = useParams()
  const { entrenamiento, loading, error, reintentar } = useDetalleEntrenamiento(id)

  if (loading) return <div className="mx-auto max-w-6xl px-4 py-10"><Cargando texto="Cargando entrenamiento…" /></div>
  if (error) return <div className="mx-auto max-w-6xl px-4 py-10"><MensajeError error={error} onReintentar={reintentar} /></div>
  if (!entrenamiento) return <NoEncontrado mensaje={`No existe el entrenamiento "${id}".`} />

  // key: al cambiar de entrenamiento se reinicia el progreso de la sesión.
  return <Detalle key={id} entrenamiento={entrenamiento} />
}

function Detalle({ entrenamiento: e }) {
  const { estaEnPlan, obtener, agregar, quitar, registrarSesion } = useMiPlan()
  const [aviso, setAviso] = useState('')
  const enPlan = estaEnPlan(e.id)
  const sesiones = obtener(e.id)?.sesiones.length ?? 0

  const registrar = () => {
    agregar(e)
    registrarSesion(e.id)
    setAviso('¡Sesión registrada en tu plan! 💪')
  }

  return (
    <>
      <section className="bg-zinc-900 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-6">
          <nav aria-label="Ruta de navegación" className="text-sm text-zinc-400">
            <Link to="/" className="hover:text-white hover:underline">Entrenamientos</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{e.titulo}</span>
          </nav>
          <div className="mt-6"><BadgeCategoria categoria={e.categoria} /></div>
          <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">{e.titulo}</h1>
          <p className="mt-3 max-w-2xl text-zinc-300">{e.descripcion}</p>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Estadistica oscura valor={formatoDuracion(e.duracionMin)} etiqueta="Duración" />
            <Estadistica oscura valor={`${e.caloriasTotales} kcal`} etiqueta="Calorías estimadas" />
            <Estadistica oscura valor={e.ejercicios.length} etiqueta="Ejercicios" />
            <Estadistica oscura valor={e.nivel} etiqueta="Nivel" />
          </dl>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1fr_320px]">
        <ListaEjercicios ejercicios={e.ejercicios} onCompletar={() => setAviso('¡Completaste todos los ejercicios! Registra la sesión.')} />

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <h2 className="font-bold">Objetivo</h2>
            <p className="mt-1 text-zinc-600">{e.objetivo}</p>
            <h2 className="mt-4 font-bold">Equipamiento</h2>
            {e.equipamiento.length ? (
              <ul className="mt-2 flex flex-wrap gap-2">
                {e.equipamiento.map((x) => <li key={x} className="rounded-full bg-zinc-100 px-3 py-1 text-sm">{x}</li>)}
              </ul>
            ) : (
              <p className="mt-1 text-zinc-600">Sin equipamiento</p>
            )}
          </div>

          <div className="rounded-2xl bg-zinc-900 p-5 text-white">
            <p className="text-sm text-zinc-400">
              {enPlan ? `En tu plan · ${plural(sesiones, 'sesión', 'sesiones')} registrada${sesiones === 1 ? '' : 's'}` : 'Aún no está en tu plan'}
            </p>
            <button type="button" onClick={registrar} className="mt-4 w-full rounded-full bg-lima py-3 font-bold text-zinc-900 hover:bg-lime-200">
              Registrar sesión completada
            </button>
            {enPlan ? (
              <button type="button" onClick={() => quitar(e.id)} className="mt-2 w-full rounded-full border border-white/20 py-3 text-sm font-semibold hover:bg-white/10">
                Quitar de mi plan
              </button>
            ) : (
              <button type="button" onClick={() => agregar(e)} className="mt-2 w-full rounded-full border border-white/20 py-3 text-sm font-semibold hover:bg-white/10">
                Agregar a mi plan
              </button>
            )}
            {aviso && <p role="status" className="mt-3 text-sm text-lima">{aviso}</p>}
          </div>
        </aside>
      </div>
    </>
  )
}
