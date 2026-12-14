// Servidor MSW para el navegador (Service Worker).
import { setupWorker } from 'msw/browser'
import { getResponse } from 'msw'
import { crearHandlers } from './handlers.js'

const handlers = crearHandlers({ latencia: 400 })
export const worker = setupWorker(...handlers)

// Si el navegador no permite Service Workers (p. ej. Firefox en modo privado),
// se envuelve fetch y se responde con los mismos handlers en memoria.
function activarFallbackEnMemoria() {
  const fetchOriginal = window.fetch.bind(window)
  window.fetch = async (input, init) => {
    const respuesta = await getResponse(handlers, new Request(input, init))
    return respuesta ?? fetchOriginal(input, init)
  }
}

export async function iniciarBackendMock() {
  if (!('serviceWorker' in navigator)) return activarFallbackEnMemoria()
  try {
    await worker.start({
      serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
      onUnhandledRequest: 'bypass',
      quiet: import.meta.env.PROD,
    })
  } catch (error) {
    console.warn('[mock] Service Worker no disponible, usando backend en memoria.', error)
    activarFallbackEnMemoria()
  }
}
