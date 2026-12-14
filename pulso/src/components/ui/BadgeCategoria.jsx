import { estiloCategoria } from '../../utils/formato.js'

export default function BadgeCategoria({ categoria }) {
  const { badge, icono } = estiloCategoria(categoria)
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${badge}`}>
      <span aria-hidden="true">{icono}</span>
      {categoria}
    </span>
  )
}
