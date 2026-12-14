// Se ejecuta antes de cada archivo de pruebas.
import '@testing-library/jest-dom'
import { server } from './mocks/server.js'

// MSW intercepta TODAS las peticiones de las pruebas (REST y GraphQL).
// 'error' hace fallar la prueba si se llama a un endpoint no simulado.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => {
  server.resetHandlers() // quita los handlers sobrescritos en una prueba
  localStorage.clear()
})
afterAll(() => server.close())

// jsdom no implementa scrollTo
window.scrollTo = jest.fn()
