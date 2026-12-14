import { renderHook, waitFor } from '@testing-library/react'
import { useCategorias, useDetalleEntrenamiento, useEntrenamientos } from '../../hooks/useEntrenamientos.js'

describe('hooks de datos (con MSW)', () => {
  test('useEntrenamientos trae la lista por REST', async () => {
    const { result } = renderHook(() => useEntrenamientos({ categoria: 'HIIT' }))
    expect(result.current.entrenamientos).toEqual([])
    await waitFor(() => expect(result.current.total).toBe(2))
    expect(result.current.entrenamientos.map((e) => e.categoria)).toEqual(['HIIT', 'HIIT'])
  })

  test('useEntrenamientos funciona sin argumentos', async () => {
    const { result } = renderHook(() => useEntrenamientos())
    await waitFor(() => expect(result.current.total).toBe(12))
  })

  test('useCategorias trae las categorías por REST', async () => {
    const { result } = renderHook(() => useCategorias())
    await waitFor(() => expect(result.current).toHaveLength(6))
  })

  test('useDetalleEntrenamiento trae el detalle por GraphQL', async () => {
    const { result } = renderHook(() => useDetalleEntrenamiento('core-abdomen'))
    await waitFor(() => expect(result.current.entrenamiento?.titulo).toBe('Core de acero'))
    expect(result.current.entrenamiento.ejercicios).toHaveLength(5)
  })
})
