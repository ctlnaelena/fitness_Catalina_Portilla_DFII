import { act, renderHook } from '@testing-library/react'
import { CLAVE_STORAGE, PlanProvider, useMiPlan } from '../../context/PlanContext.jsx'
import { itemPlan, precargarPlan } from '../test-utils.jsx'

const wrapper = ({ children }) => <PlanProvider>{children}</PlanProvider>
const entrenamiento = { id: 'hiit-tabata', titulo: 'HIIT Tabata 20/10', categoria: 'HIIT', duracionMin: 20, caloriasTotales: 230, otro: 'ignorado' }

describe('PlanContext', () => {
  test('empieza vacío', () => {
    const { result } = renderHook(() => useMiPlan(), { wrapper })
    expect(result.current.plan).toEqual([])
    expect(result.current.resumen).toEqual({ entrenamientos: 0, sesiones: 0, minutos: 0, calorias: 0 })
  })

  test('agrega un entrenamiento una sola vez y guarda solo los campos necesarios', () => {
    const { result } = renderHook(() => useMiPlan(), { wrapper })
    act(() => result.current.agregar(entrenamiento))
    act(() => result.current.agregar(entrenamiento))
    expect(result.current.plan).toEqual([itemPlan()])
    expect(result.current.estaEnPlan('hiit-tabata')).toBe(true)
    expect(result.current.obtener('hiit-tabata').titulo).toBe('HIIT Tabata 20/10')
  })

  test('registra sesiones y calcula el resumen', () => {
    const { result } = renderHook(() => useMiPlan(), { wrapper })
    act(() => result.current.agregar(entrenamiento))
    act(() => result.current.registrarSesion('hiit-tabata', '2026-12-01T10:00:00.000Z'))
    act(() => result.current.registrarSesion('hiit-tabata'))
    act(() => result.current.registrarSesion('otro-id')) // no afecta a otros

    expect(result.current.obtener('hiit-tabata').sesiones).toHaveLength(2)
    expect(result.current.resumen).toEqual({ entrenamientos: 1, sesiones: 2, minutos: 40, calorias: 460 })
  })

  test('quita y vacía el plan', () => {
    const { result } = renderHook(() => useMiPlan(), { wrapper })
    act(() => result.current.agregar(entrenamiento))
    act(() => result.current.agregar({ ...entrenamiento, id: 'otro' }))
    act(() => result.current.quitar('hiit-tabata'))
    expect(result.current.plan.map((p) => p.id)).toEqual(['otro'])
    act(() => result.current.vaciar())
    expect(result.current.plan).toEqual([])
  })

  test('persiste en localStorage y lo recupera al montar', () => {
    const { result, unmount } = renderHook(() => useMiPlan(), { wrapper })
    act(() => result.current.agregar(entrenamiento))
    expect(JSON.parse(localStorage.getItem(CLAVE_STORAGE))).toHaveLength(1)
    unmount()

    const { result: nuevo } = renderHook(() => useMiPlan(), { wrapper })
    expect(nuevo.current.plan).toHaveLength(1)
  })

  test.each([['{no es json'], ['{"a":1}']])('ignora datos guardados inválidos: %s', (valor) => {
    localStorage.setItem(CLAVE_STORAGE, valor)
    const { result } = renderHook(() => useMiPlan(), { wrapper })
    expect(result.current.plan).toEqual([])
  })

  test('sigue funcionando si localStorage está bloqueado', () => {
    precargarPlan([])
    const espia = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    const { result } = renderHook(() => useMiPlan(), { wrapper })
    act(() => result.current.agregar(entrenamiento))
    expect(result.current.plan).toHaveLength(1)
    espia.mockRestore()
  })

  test('useMiPlan fuera del Provider lanza un error claro', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => renderHook(() => useMiPlan())).toThrow('useMiPlan debe usarse dentro de <PlanProvider>')
    console.error.mockRestore()
  })
})
