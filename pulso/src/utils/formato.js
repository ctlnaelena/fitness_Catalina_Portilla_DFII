// Utilidades de presentación (funciones puras, fáciles de probar).

export function formatoDuracion(minutos) {
  if (minutos < 60) return `${minutos} min`
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  return m ? `${h} h ${m} min` : `${h} h`
}

export function formatoSegundos(seg) {
  if (seg < 60) return `${seg} s`
  const m = Math.floor(seg / 60)
  const s = seg % 60
  return s ? `${m} min ${s} s` : `${m} min`
}

// "4 × 10 reps" o "3 × 45 s"
export function formatoVolumen({ series, repeticiones, duracionSeg }) {
  const carga = repeticiones ? `${repeticiones} reps` : formatoSegundos(duracionSeg)
  return series > 1 ? `${series} × ${carga}` : carga
}

const fecha = new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'short', year: 'numeric' })
export const formatoFecha = (iso) => fecha.format(new Date(iso))

export const plural = (n, singular, pluralTxt = `${singular}s`) => `${n} ${n === 1 ? singular : pluralTxt}`

// Estilos por categoría (clases completas para que Tailwind las detecte).
const ESTILOS = {
  Cardio: { badge: 'bg-rose-100 text-rose-800', barra: 'bg-rose-500', icono: '❤️' },
  Fuerza: { badge: 'bg-indigo-100 text-indigo-800', barra: 'bg-indigo-500', icono: '🏋️' },
  HIIT: { badge: 'bg-orange-100 text-orange-800', barra: 'bg-orange-500', icono: '⚡' },
  Core: { badge: 'bg-amber-100 text-amber-800', barra: 'bg-amber-500', icono: '🎯' },
  Flexibilidad: { badge: 'bg-emerald-100 text-emerald-800', barra: 'bg-emerald-500', icono: '🧘' },
  Ciclismo: { badge: 'bg-sky-100 text-sky-800', barra: 'bg-sky-500', icono: '🚴' },
}
const ESTILO_POR_DEFECTO = { badge: 'bg-zinc-100 text-zinc-800', barra: 'bg-zinc-500', icono: '🏃' }

export const estiloCategoria = (categoria) => ESTILOS[categoria] ?? ESTILO_POR_DEFECTO
