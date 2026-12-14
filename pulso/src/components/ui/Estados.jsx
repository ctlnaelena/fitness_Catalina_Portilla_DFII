// Componentes reutilizables para los estados de una petición.

export function Cargando({ texto = 'Cargando…' }) {
  return (
    <p role="status" className="flex items-center gap-3 py-6 text-zinc-500">
      <span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-2 border-lima-oscuro border-t-transparent" />
      {texto}
    </p>
  )
}

export function Esqueleto({ cantidad = 6 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: cantidad }, (_, i) => (
        <div key={i} data-testid="esqueleto" className="esqueleto h-52 rounded-2xl" />
      ))}
    </div>
  )
}

export function MensajeError({ error, onReintentar }) {
  return (
    <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800">
      <p className="font-semibold">No pudimos cargar la información.</p>
      <p className="mt-1 text-sm">{error.message}</p>
      {onReintentar && (
        <button type="button" onClick={onReintentar} className="mt-4 rounded-full bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800">
          Reintentar
        </button>
      )}
    </div>
  )
}

export function SinResultados({ titulo, children }) {
  return (
    <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center">
      <p className="text-lg font-semibold">{titulo}</p>
      {children && <div className="mt-2 text-sm text-zinc-500">{children}</div>}
    </div>
  )
}
