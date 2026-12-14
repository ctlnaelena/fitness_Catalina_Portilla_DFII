import { createContext, useContext, useEffect, useState } from 'react'

const PlanContext = createContext(null)
export const CLAVE_STORAGE = 'pulso:mi-plan'

function leerPlan() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_STORAGE))
    return Array.isArray(guardado) ? guardado : []
  } catch {
    return []
  }
}

/**
 * Estado global del plan de entrenamiento del usuario.
 * Cada ítem: { id, titulo, categoria, duracionMin, caloriasTotales, sesiones: [fechaISO] }
 */
export function PlanProvider({ children }) {
  const [plan, setPlan] = useState(leerPlan)

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(plan))
    } catch {
      /* almacenamiento bloqueado: el plan vive solo en memoria */
    }
  }, [plan])

  const estaEnPlan = (id) => plan.some((p) => p.id === id)
  const obtener = (id) => plan.find((p) => p.id === id)

  const agregar = (e) =>
    setPlan((prev) =>
      prev.some((p) => p.id === e.id)
        ? prev
        : [
            ...prev,
            {
              id: e.id,
              titulo: e.titulo,
              categoria: e.categoria,
              duracionMin: e.duracionMin,
              caloriasTotales: e.caloriasTotales,
              sesiones: [],
            },
          ],
    )

  const quitar = (id) => setPlan((prev) => prev.filter((p) => p.id !== id))

  const registrarSesion = (id, fecha = new Date().toISOString()) =>
    setPlan((prev) => prev.map((p) => (p.id === id ? { ...p, sesiones: [...p.sesiones, fecha] } : p)))

  const vaciar = () => setPlan([])

  const sesionesTotales = plan.reduce((t, p) => t + p.sesiones.length, 0)
  const resumen = {
    entrenamientos: plan.length,
    sesiones: sesionesTotales,
    minutos: plan.reduce((t, p) => t + p.duracionMin * p.sesiones.length, 0),
    calorias: plan.reduce((t, p) => t + p.caloriasTotales * p.sesiones.length, 0),
  }

  const valor = { plan, resumen, estaEnPlan, obtener, agregar, quitar, registrarSesion, vaciar }
  return <PlanContext.Provider value={valor}>{children}</PlanContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMiPlan() {
  const ctx = useContext(PlanContext)
  if (!ctx) throw new Error('useMiPlan debe usarse dentro de <PlanProvider>')
  return ctx
}
