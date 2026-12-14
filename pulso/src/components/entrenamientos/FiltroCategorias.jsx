// Botones para filtrar por categoría (componente controlado).
export default function FiltroCategorias({ categorias, activa, onCambio }) {
  const clase = (seleccionado) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
      seleccionado ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500'
    }`

  return (
    <div role="group" aria-label="Filtrar por categoría" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      <button type="button" className={clase(!activa)} aria-pressed={!activa} onClick={() => onCambio('')}>
        Todas
      </button>
      {categorias.map((c) => (
        <button key={c} type="button" className={clase(activa === c)} aria-pressed={activa === c} onClick={() => onCambio(c)}>
          {c}
        </button>
      ))}
    </div>
  )
}
