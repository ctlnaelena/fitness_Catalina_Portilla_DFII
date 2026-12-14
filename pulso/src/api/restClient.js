import { REST_URL, urlAbsoluta } from './config.js'

async function getJSON(ruta, { params = {}, signal } = {}) {
  const url = urlAbsoluta(`${REST_URL}${ruta}`)
  Object.entries(params).forEach(([clave, valor]) => {
    if (valor) url.searchParams.set(clave, valor)
  })
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`Error ${res.status} al consultar ${ruta}`)
  return res.json()
}

// Cliente de la API REST
export const api = {
  listarEntrenamientos: (filtros, opciones) => getJSON('/entrenamientos', { ...opciones, params: filtros }),
  listarCategorias: (opciones) => getJSON('/categorias', opciones),
}
