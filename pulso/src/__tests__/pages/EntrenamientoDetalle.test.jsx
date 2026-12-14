import { screen, within } from '@testing-library/react'
import { graphql, HttpResponse } from 'msw'
import { server } from '../../mocks/server.js'
import { CLAVE_STORAGE } from '../../context/PlanContext.jsx'
import { itemPlan, precargarPlan, renderApp } from '../test-utils.jsx'

const leerPlan = () => JSON.parse(localStorage.getItem(CLAVE_STORAGE))

describe('Vista: detalle de entrenamiento (GraphQL)', () => {
  test('muestra los datos y los ejercicios obtenidos por GraphQL', async () => {
    renderApp('/entrenamientos/fuerza-tren-superior')
    expect(screen.getByText('Cargando entrenamiento…')).toBeInTheDocument()

    expect(await screen.findByRole('heading', { level: 1, name: 'Fuerza tren superior' })).toBeInTheDocument()
    expect(screen.getByText('45 min')).toBeInTheDocument()
    expect(screen.getByText('215 kcal')).toBeInTheDocument()
    expect(screen.getByText('Ganar fuerza')).toBeInTheDocument()
    expect(screen.getByText('Mancuernas')).toBeInTheDocument()
    expect(screen.getAllByRole('checkbox')).toHaveLength(6)
    expect(screen.getByText('Press de banca con mancuernas')).toBeInTheDocument()
  })

  test('indica cuando no requiere equipamiento', async () => {
    renderApp('/entrenamientos/hiit-tabata')
    expect(await screen.findByText('Sin equipamiento')).toBeInTheDocument()
  })

  test('agrega y quita el entrenamiento del plan', async () => {
    const { user } = renderApp('/entrenamientos/core-abdomen')
    await user.click(await screen.findByRole('button', { name: 'Agregar a mi plan' }))

    expect(screen.getByText('En tu plan · 0 sesiones registradas')).toBeInTheDocument()
    expect(screen.getByTestId('contador-plan')).toHaveTextContent('1')
    expect(leerPlan()[0].id).toBe('core-abdomen')

    await user.click(screen.getByRole('button', { name: 'Quitar de mi plan' }))
    expect(screen.getByText('Aún no está en tu plan')).toBeInTheDocument()
    expect(screen.queryByTestId('contador-plan')).not.toBeInTheDocument()
  })

  test('registrar sesión lo agrega al plan y suma sesiones', async () => {
    const { user } = renderApp('/entrenamientos/hiit-express')
    const registrar = await screen.findByRole('button', { name: 'Registrar sesión completada' })

    await user.click(registrar)
    expect(screen.getByText('En tu plan · 1 sesión registrada')).toBeInTheDocument()
    expect(screen.getByText('¡Sesión registrada en tu plan! 💪')).toBeInTheDocument()

    await user.click(registrar)
    expect(screen.getByText('En tu plan · 2 sesiones registradas')).toBeInTheDocument()
    expect(leerPlan()[0].sesiones).toHaveLength(2)
  })

  test('avisa al completar todos los ejercicios', async () => {
    const { user } = renderApp('/entrenamientos/flexibilidad-post')
    await screen.findByRole('heading', { level: 1 })
    for (const casilla of screen.getAllByRole('checkbox')) await user.click(casilla)
    expect(screen.getByText('¡Completaste todos los ejercicios! Registra la sesión.')).toBeInTheDocument()
  })

  test('respeta un plan ya guardado', async () => {
    precargarPlan([itemPlan({ sesiones: ['2026-12-01T10:00:00.000Z'] })])
    renderApp('/entrenamientos/hiit-tabata')
    expect(await screen.findByText('En tu plan · 1 sesión registrada')).toBeInTheDocument()
  })

  test('muestra 404 si el entrenamiento no existe', async () => {
    const { user } = renderApp('/entrenamientos/no-existe')
    expect(await screen.findByText('No existe el entrenamiento "no-existe".')).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Volver a entrenamientos' }))
    expect(screen.getByTestId('ruta-actual')).toHaveTextContent(/^\/$/)
  })

  test('muestra el error de GraphQL y permite reintentar', async () => {
    server.use(
      graphql.query('DetalleEntrenamiento', () => HttpResponse.json({ errors: [{ message: 'Servidor caído' }] }), { once: true }),
    )
    const { user } = renderApp('/entrenamientos/core-abdomen')
    expect(await screen.findByRole('alert')).toHaveTextContent('Servidor caído')
    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Core de acero' })).toBeInTheDocument()
  })

  test('el enlace de la ruta de navegación vuelve al listado', async () => {
    const { user } = renderApp('/entrenamientos/core-abdomen')
    const nav = await screen.findByRole('navigation', { name: 'Ruta de navegación' })
    await user.click(within(nav).getByRole('link', { name: 'Entrenamientos' }))
    expect(await screen.findByText('12 entrenamientos disponibles')).toBeInTheDocument()
  })
})
