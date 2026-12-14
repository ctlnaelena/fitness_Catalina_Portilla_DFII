import EntrenamientoCard from './EntrenamientoCard.jsx'
import { Esqueleto, MensajeError, SinResultados } from '../ui/Estados.jsx'
import { useMiPlan } from '../../context/PlanContext.jsx'

export default function ListaEntrenamientos({ entrenamientos, loading, error, onReintentar }) {
  const { estaEnPlan } = useMiPlan()

  if (error) return <MensajeError error={error} onReintentar={onReintentar} />
  if (loading && entrenamientos.length === 0) return <Esqueleto />
  if (entrenamientos.length === 0) {
    return <SinResultados titulo="No hay entrenamientos con esos filtros">Prueba con otra búsqueda o categoría.</SinResultados>
  }
  return (
    <ul aria-label="Entrenamientos" className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${loading ? 'opacity-60' : ''}`}>
      {entrenamientos.map((e) => (
        <li key={e.id} className="flex">
          <EntrenamientoCard entrenamiento={e} enPlan={estaEnPlan(e.id)} />
        </li>
      ))}
    </ul>
  )
}
