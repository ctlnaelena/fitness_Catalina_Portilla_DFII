import { useState } from 'react'
import { formatoSegundos, formatoVolumen } from '../../utils/formato.js'

/**
 * Lista de ejercicios con casillas para seguir la sesión en vivo.
 * Llama a onCompletar() cuando se marcan todos.
 */
export default function ListaEjercicios({ ejercicios, onCompletar }) {
  const [hechos, setHechos] = useState(() => new Set())
  const porcentaje = Math.round((hechos.size / ejercicios.length) * 100)

  const alternar = (indice) => {
    const siguiente = new Set(hechos)
    if (siguiente.has(indice)) siguiente.delete(indice)
    else siguiente.add(indice)
    setHechos(siguiente)
    if (siguiente.size === ejercicios.length) onCompletar?.()
  }

  return (
    <section aria-labelledby="titulo-ejercicios">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 id="titulo-ejercicios" className="text-xl font-bold">Ejercicios</h2>
        <p className="text-sm text-zinc-500">{hechos.size} de {ejercicios.length} completados</p>
      </div>
      <div
        role="progressbar"
        aria-label="Progreso de la sesión"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={porcentaje}
        className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-200"
      >
        <div className="h-full bg-lima-oscuro transition-all" style={{ width: `${porcentaje}%` }} />
      </div>

      <ol className="mt-4 space-y-3">
        {ejercicios.map((ej, i) => (
          <li key={ej.nombre}>
            <label className={`flex cursor-pointer items-start gap-4 rounded-2xl border bg-white p-4 transition ${hechos.has(i) ? 'border-lima-oscuro bg-lime-50' : 'border-zinc-200 hover:border-zinc-400'}`}>
              <input type="checkbox" checked={hechos.has(i)} onChange={() => alternar(i)} className="mt-1 h-5 w-5 accent-lime-600" />
              <span className="flex-1">
                <span className={`block font-semibold ${hechos.has(i) ? 'text-zinc-500 line-through' : ''}`}>{ej.nombre}</span>
                <span className="block text-sm text-zinc-500">{ej.musculo}</span>
              </span>
              <span className="grid shrink-0 gap-0.5 text-right text-sm">
                <span className="font-semibold">{formatoVolumen(ej)}</span>
                <span className="text-zinc-500">{ej.descansoSeg ? `Descanso ${formatoSegundos(ej.descansoSeg)}` : 'Sin descanso'}</span>
                <span className="text-orange-600">🔥 {ej.calorias} kcal</span>
              </span>
            </label>
          </li>
        ))}
      </ol>
    </section>
  )
}
