// Servidor MSW para Node (lo usa Jest).
import { setupServer } from 'msw/node'
import { handlers } from './handlers.js'

export const server = setupServer(...handlers)
