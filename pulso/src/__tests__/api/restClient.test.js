import { http, HttpResponse } from 'msw'
import { server } from '../../mocks/server.js'
import { api } from '../../api/restClient.js'

describe('API REST (cliente)', () => {
  test('lista todos los entrenamientos con título, duración y categoría', async () => {
    const { total, data } = await api.listarEntrenamientos({})
    expect(total).toBe(12)
    expect(data[0]).toEqual(
      expect.objectContaining({ titulo: expect.any(String), duracionMin: expect.any(Number), categoria: expect.any(String) }),
    )
  })

  test('envía los filtros como query params y omite los vacíos', async () => {
    let urlRecibida
    server.use(
      http.get('*/api/entrenamientos', ({ request }) => {
        urlRecibida = new URL(request.url)
        return HttpResponse.json({ total: 0, data: [] })
      }),
    )
    await api.listarEntrenamientos({ categoria: 'Fuerza', q: '' })
    expect(urlRecibida.searchParams.get('categoria')).toBe('Fuerza')
    expect(urlRecibida.searchParams.has('q')).toBe(false)
  })

  test('filtra por categoría y por texto (sin importar tildes)', async () => {
    const fuerza = await api.listarEntrenamientos({ categoria: 'Fuerza' })
    expect(fuerza.data.every((e) => e.categoria === 'Fuerza')).toBe(true)

    const busqueda = await api.listarEntrenamientos({ q: 'aerobico' })
    expect(busqueda.data.map((e) => e.id)).toEqual(['ciclismo-fondo'])
  })

  test('lista las categorías', async () => {
    const { data } = await api.listarCategorias()
    expect(data).toEqual(expect.arrayContaining(['Cardio', 'Fuerza', 'HIIT']))
  })

  test('lanza un error si el servidor responde con error', async () => {
    server.use(http.get('*/api/categorias', () => new HttpResponse(null, { status: 500 })))
    await expect(api.listarCategorias()).rejects.toThrow('Error 500 al consultar /categorias')
  })
})
