import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useCategorias, useEntrenamientos } from '../hooks/useEntrenamientos.js'
import Buscador from '../components/entrenamientos/Buscador.jsx'
import FiltroCategorias from '../components/entrenamientos/FiltroCategorias.jsx'
import ListaEntrenamientos from '../components/entrenamientos/ListaEntrenamientos.jsx'
import { plural } from '../utils/formato.js'

export default function Entrenamientos() {
  // Filtros en la URL (?categoria=...&q=...) para poder compartir el enlace.
  const [params, setParams] = useSearchParams()
  const categoria = params.get('categoria') ?? ''
  const q = params.get('q') ?? ''

  // Ref con los filtros más recientes: así el debounce del buscador nunca
  // usa filtros antiguos si el usuario cambia de categoría mientras escribe.
  const paramsActuales = useRef(params)
  paramsActuales.current = params

  const actualizar = (cambios) => {
    const siguiente = new URLSearchParams(paramsActuales.current)
    Object.entries(cambios).forEach(([k, v]) => (v ? siguiente.set(k, v) : siguiente.delete(k)))
    setParams(siguiente, { replace: true })
  }

  // El texto se escribe en estado local y se envía a la API 300 ms después (debounce).
  const [texto, setTexto] = useState(q)
  useEffect(() => {
    if (texto === q) return undefined
    const t = setTimeout(() => actualizar({ q: texto }), 300)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texto])

  const categorias = useCategorias()
  const { entrenamientos, total, loading, error, reintentar } = useEntrenamientos({ categoria, q })

  return (
    <>
      <section className="bg-zinc-900 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:pb-16 sm:pt-14">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lima">Tu entrenamiento, bajo control</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">Elige una rutina y sigue tu progreso.</h1>
          <p className="mt-3 max-w-xl text-zinc-400">
            Explora entrenamientos por categoría, revisa cada ejercicio y registra tus sesiones en tu plan.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="space-y-4">
          <Buscador valor={texto} onCambio={setTexto} />
          <FiltroCategorias categorias={categorias} activa={categoria} onCambio={(c) => actualizar({ categoria: c })} />
        </div>
        <p className="mt-6 text-sm text-zinc-500" aria-live="polite">
          {loading ? 'Buscando…' : `${plural(total, 'entrenamiento')} disponible${total === 1 ? '' : 's'}`}
        </p>
        <div className="mt-4">
          <ListaEntrenamientos entrenamientos={entrenamientos} loading={loading} error={error} onReintentar={reintentar} />
        </div>
      </div>
    </>
  )
}
