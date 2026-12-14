import { screen, waitFor, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../../mocks/server.js'
import { itemPlan, precargarPlan, renderApp } from '../test-utils.jsx'

const tarjetas = () => screen.getAllByTestId('entrenamiento-card')

describe('Vista: listado de entrenamientos (REST)', () => {
  test('muestra el esqueleto y luego los 12 entrenamientos', async () => {
    renderApp('/')
    expect(screen.getAllByTestId('esqueleto').length).toBeGreaterThan(0)
    expect(await screen.findByText('12 entrenamientos disponibles')).toBeInTheDocument()
    expect(tarjetas()).toHaveLength(12)
  })

  test('filtra por categoría y lo refleja en la URL', async () => {
    const { user } = renderApp('/')
    await screen.findByText('12 entrenamientos disponibles')

    await user.click(await screen.findByRole('button', { name: 'Ciclismo' }))
    expect(await screen.findByText('2 entrenamientos disponibles')).toBeInTheDocument()
    expect(screen.getByTestId('ruta-actual')).toHaveTextContent('?categoria=Ciclismo')
    tarjetas().forEach((t) => expect(within(t).getByText('Ciclismo')).toBeInTheDocument())

    await user.click(screen.getByRole('button', { name: 'Todas' }))
    expect(await screen.findByText('12 entrenamientos disponibles')).toBeInTheDocument()
  })

  test('busca por texto (con debounce) y muestra "sin resultados"', async () => {
    const { user } = renderApp('/')
    await screen.findByText('12 entrenamientos disponibles')
    const buscador = screen.getByRole('searchbox', { name: 'Buscar entrenamiento' })

    await user.type(buscador, 'yoga')
    expect(await screen.findByText('1 entrenamiento disponible')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Yoga de movilidad' })).toBeInTheDocument()
    expect(screen.getByTestId('ruta-actual')).toHaveTextContent('?q=yoga')

    await user.clear(buscador)
    await user.type(buscador, 'natacion')
    expect(await screen.findByText('No hay entrenamientos con esos filtros')).toBeInTheDocument()
  })

  test('lee los filtros iniciales desde la URL', async () => {
    renderApp('/?categoria=HIIT')
    expect(await screen.findByText('2 entrenamientos disponibles')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'HIIT' })).toHaveAttribute('aria-pressed', 'true')
  })

  test('indica qué entrenamientos ya están en el plan', async () => {
    precargarPlan([itemPlan()])
    renderApp('/')
    const tarjeta = (await screen.findByRole('heading', { name: 'HIIT Tabata 20/10' })).closest('article')
    expect(within(tarjeta).getByText('✓ En tu plan')).toBeInTheDocument()
  })

  test('muestra error y se recupera al reintentar', async () => {
    server.use(http.get('*/api/entrenamientos', () => new HttpResponse(null, { status: 500 }), { once: true }))
    const { user } = renderApp('/')
    expect(await screen.findByRole('alert')).toHaveTextContent('Error 500')

    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    await waitFor(() => expect(tarjetas()).toHaveLength(12))
  })
})
