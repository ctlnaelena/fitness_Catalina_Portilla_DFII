// Consulta GraphQL con los detalles de un entrenamiento.
export const DETALLE_ENTRENAMIENTO = /* GraphQL */ `
  query DetalleEntrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id
      titulo
      categoria
      nivel
      duracionMin
      descripcion
      objetivo
      equipamiento
      caloriasTotales
      ejercicios {
        nombre
        musculo
        series
        repeticiones
        duracionSeg
        descansoSeg
        calorias
      }
    }
  }
`
