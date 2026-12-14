export default function Buscador({ valor, onCambio }) {
  return (
    <label className="relative block">
      <span className="sr-only">Buscar entrenamiento</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        value={valor}
        onChange={(e) => onCambio(e.target.value)}
        placeholder="Busca por nombre, objetivo o categoría"
        className="w-full rounded-2xl border border-zinc-300 bg-white py-3.5 pl-12 pr-4 outline-none placeholder:text-zinc-400 focus:border-lima-oscuro focus:ring-4 focus:ring-lime-100"
      />
    </label>
  )
}
