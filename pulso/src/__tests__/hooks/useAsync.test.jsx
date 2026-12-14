import { act, renderHook, waitFor } from '@testing-library/react'
import { useAsync } from '../../hooks/useAsync.js'

describe('useAsync', () => {
  test('pasa de cargando a datos', async () => {
    const { result } = renderHook(() => useAsync(() => Promise.resolve('hola'), []))
    expect(result.current.loading).toBe(true)
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.data).toBe('hola')
    expect(result.current.error).toBeNull()
  })

  test('guarda el error y permite reintentar', async () => {
    const fn = jest.fn().mockRejectedValueOnce(new Error('falló')).mockResolvedValueOnce('ok')
    const { result } = renderHook(() => useAsync(fn, []))

    await waitFor(() => expect(result.current.error?.message).toBe('falló'))
    act(() => result.current.reintentar())
    await waitFor(() => expect(result.current.data).toBe('ok'))
    expect(fn).toHaveBeenCalledTimes(2)
  })

  test('vuelve a ejecutar al cambiar dependencias y aborta la petición anterior', async () => {
    const señales = []
    const fn = jest.fn((signal) => {
      señales.push(signal)
      return Promise.resolve('dato')
    })
    const { rerender, result } = renderHook(({ dep }) => useAsync(fn, [dep]), { initialProps: { dep: 1 } })
    rerender({ dep: 2 })
    await waitFor(() => expect(result.current.data).toBe('dato'))
    expect(fn).toHaveBeenCalledTimes(2)
    expect(señales[0].aborted).toBe(true)
  })

  test('ignora respuestas que llegan después de desmontar', async () => {
    let resolver
    const { result, unmount } = renderHook(() => useAsync(() => new Promise((r) => (resolver = r)), []))
    unmount()
    await act(async () => resolver('tarde'))
    expect(result.current.data).toBeNull()
  })

  test('ignora errores que llegan después de desmontar', async () => {
    let rechazar
    const { result, unmount } = renderHook(() => useAsync(() => new Promise((_, r) => (rechazar = r)), []))
    unmount()
    await act(async () => rechazar(new Error('tarde')))
    expect(result.current.error).toBeNull()
  })
})
