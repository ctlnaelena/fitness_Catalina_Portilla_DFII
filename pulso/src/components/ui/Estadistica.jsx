// Tarjeta de un dato numérico: "45 min · Duración"
export default function Estadistica({ valor, etiqueta, oscura = false }) {
  return (
    <div className={`rounded-2xl p-4 ${oscura ? 'bg-white/10' : 'border border-zinc-200 bg-white'}`}>
      <dd className="text-2xl font-extrabold">{valor}</dd>
      <dt className={`text-sm ${oscura ? 'text-zinc-400' : 'text-zinc-500'}`}>{etiqueta}</dt>
    </div>
  )
}
