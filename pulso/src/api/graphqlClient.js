import { GRAPHQL_URL, urlAbsoluta } from './config.js'

// Cliente GraphQL mínimo: POST con { query, variables }.
export async function graphqlRequest(query, variables = {}, { signal } = {}) {
  const res = await fetch(urlAbsoluta(GRAPHQL_URL), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query, variables }),
    signal,
  })
  if (!res.ok) throw new Error(`Error ${res.status} en el servidor GraphQL`)
  const { data, errors } = await res.json()
  if (errors?.length) throw new Error(errors.map((e) => e.message).join(' · '))
  return data
}
