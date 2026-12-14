// URLs relativas al documento: funcionan en localhost, en GitHub Pages y en Jest.
export const REST_URL = 'api'
export const GRAPHQL_URL = 'graphql'

export const urlAbsoluta = (ruta) => new URL(ruta, document.baseURI)
