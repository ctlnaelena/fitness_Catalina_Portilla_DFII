import {
  estiloCategoria,
  formatoDuracion,
  formatoFecha,
  formatoSegundos,
  formatoVolumen,
  plural,
} from '../../utils/formato.js'

describe('utils/formato', () => {
  test.each([
    [30, '30 min'],
    [60, '1 h'],
    [90, '1 h 30 min'],
  ])('formatoDuracion(%i) → %s', (min, esperado) => {
    expect(formatoDuracion(min)).toBe(esperado)
  })

  test.each([
    [45, '45 s'],
    [120, '2 min'],
    [90, '1 min 30 s'],
  ])('formatoSegundos(%i) → %s', (seg, esperado) => {
    expect(formatoSegundos(seg)).toBe(esperado)
  })

  test('formatoVolumen usa repeticiones o tiempo y omite "1 ×"', () => {
    expect(formatoVolumen({ series: 4, repeticiones: 10, duracionSeg: null })).toBe('4 × 10 reps')
    expect(formatoVolumen({ series: 3, repeticiones: null, duracionSeg: 45 })).toBe('3 × 45 s')
    expect(formatoVolumen({ series: 1, repeticiones: null, duracionSeg: 300 })).toBe('5 min')
  })

  test('plural elige singular o plural', () => {
    expect(plural(1, 'sesión', 'sesiones')).toBe('1 sesión')
    expect(plural(3, 'sesión', 'sesiones')).toBe('3 sesiones')
    expect(plural(2, 'ejercicio')).toBe('2 ejercicios')
  })

  test('formatoFecha devuelve una fecha legible en español', () => {
    expect(formatoFecha('2026-12-13T12:00:00.000Z')).toMatch(/13.*dic.*2026/)
  })

  test('estiloCategoria entrega estilos conocidos y uno por defecto', () => {
    expect(estiloCategoria('Fuerza').icono).toBe('🏋️')
    expect(estiloCategoria('Natación')).toEqual(expect.objectContaining({ icono: '🏃' }))
  })
})
