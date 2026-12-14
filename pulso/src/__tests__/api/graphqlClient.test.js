import { graphql, http, HttpResponse } from 'msw'
import { server } from '../../mocks/server.js'
import { graphqlRequest } from '../../api/graphqlClient.js'
import { DETALLE_ENTRENAMIENTO } from '../../api/queries.js'

describe('API GraphQL (cliente)', () => {
  test('obtiene ejercicios, repeticiones y calorías de un entrenamiento', async () => {
    const { entrenamiento } = await graphqlRequest(DETALLE_ENTRENAMIENTO, { id: 'fuerza-tren-superior' })
    expect(entrenamiento.titulo).toBe('Fuerza tren superior')
    expect(entrenamiento.ejercicios).toHaveLength(6)
    expect(entrenamiento.ejercicios[0]).toEqual(
      expect.objectContaining({ nombre: 'Press de banca con mancuernas', series: 4, repeticiones: 10, calorias: 50 }),
    )
    // las calorías totales son la suma de las de cada ejercicio
    const suma = entrenamiento.ejercicios.reduce((t, e) => t + e.calorias, 0)
    expect(entrenamiento.caloriasTotales).toBe(suma)
  })

  test('devuelve null cuando el entrenamiento no existe', async () => {
    const { entrenamiento } = await graphqlRequest(DETALLE_ENTRENAMIENTO, { id: 'no-existe' })
    expect(entrenamiento).toBeNull()
  })

  test('convierte los "errors" de GraphQL en una excepción', async () => {
    server.use(
      graphql.query('DetalleEntrenamiento', () =>
        HttpResponse.json({ errors: [{ message: 'Campo inválido' }, { message: 'Otro error' }] }),
      ),
    )
    await expect(graphqlRequest(DETALLE_ENTRENAMIENTO, { id: 'x' })).rejects.toThrow('Campo inválido · Otro error')
  })

  test('lanza un error si la respuesta HTTP falla', async () => {
    server.use(http.post('*/graphql', () => new HttpResponse(null, { status: 503 })))
    await expect(graphqlRequest(DETALLE_ENTRENAMIENTO, { id: 'x' })).rejects.toThrow('Error 503 en el servidor GraphQL')
  })
})
