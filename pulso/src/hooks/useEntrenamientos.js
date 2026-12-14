import { api } from '../api/restClient.js'
import { graphqlRequest } from '../api/graphqlClient.js'
import { DETALLE_ENTRENAMIENTO } from '../api/queries.js'
import { useAsync } from './useAsync.js'

// REST: GET /api/entrenamientos
export function useEntrenamientos({ categoria = '', q = '' } = {}) {
  const { data, ...resto } = useAsync(
    (signal) => api.listarEntrenamientos({ categoria, q }, { signal }),
    [categoria, q],
  )
  return { entrenamientos: data?.data ?? [], total: data?.total ?? 0, ...resto }
}

// REST: GET /api/categorias
export function useCategorias() {
  const { data } = useAsync((signal) => api.listarCategorias({ signal }), [])
  return data?.data ?? []
}

// GraphQL: query DetalleEntrenamiento
export function useDetalleEntrenamiento(id) {
  const { data, ...resto } = useAsync(
    (signal) => graphqlRequest(DETALLE_ENTRENAMIENTO, { id }, { signal }),
    [id],
  )
  return { entrenamiento: data?.entrenamiento ?? null, ...resto }
}
