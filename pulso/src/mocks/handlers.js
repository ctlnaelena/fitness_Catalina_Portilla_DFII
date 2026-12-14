// Backend simulado con MSW. Los MISMOS handlers se usan:
//  - en el navegador (Service Worker) para que la app funcione en dev y GitHub Pages
//  - en Jest (msw/node) para que las pruebas unitarias no dependan de un servidor real
import { http, graphql, HttpResponse, delay } from 'msw'
import { entrenamientos, resumen, categorias } from './data/entrenamientos.js'

const normalizar = (txt) => txt.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export function crearHandlers({ latencia = 0 } = {}) {
  const esperar = () => (latencia ? delay(latencia) : undefined)

  return [
    // ---------- API REST ----------
    // GET /api/entrenamientos?categoria=Fuerza&q=texto
    http.get('*/api/entrenamientos', async ({ request }) => {
      await esperar()
      const url = new URL(request.url)
      const categoria = url.searchParams.get('categoria')
      const q = normalizar(url.searchParams.get('q') ?? '')

      let lista = entrenamientos
      if (categoria) lista = lista.filter((e) => e.categoria === categoria)
      if (q) lista = lista.filter((e) => normalizar(`${e.titulo} ${e.descripcion} ${e.categoria}`).includes(q))

      return HttpResponse.json({ total: lista.length, data: lista.map(resumen) })
    }),

    // GET /api/categorias
    http.get('*/api/categorias', async () => {
      await esperar()
      return HttpResponse.json({ data: categorias })
    }),

    // ---------- API GraphQL ----------
    // query DetalleEntrenamiento($id: ID!) { entrenamiento(id: $id) { ... } }
    graphql.query('DetalleEntrenamiento', async ({ variables }) => {
      await esperar()
      const entrenamiento = entrenamientos.find((e) => e.id === variables.id) ?? null
      return HttpResponse.json({ data: { entrenamiento } })
    }),
  ]
}

export const handlers = crearHandlers()
