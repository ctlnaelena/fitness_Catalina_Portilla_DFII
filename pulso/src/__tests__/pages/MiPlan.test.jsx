import { screen, within } from '@testing-library/react'
import { itemPlan, precargarPlan, renderApp } from '../test-utils.jsx'


describe('Vista: Mi plan', () => {
  test('muestra el estado vacío con enlace al listado', async () => {
    const { user } = renderApp('/mi-plan')
    expect(screen.getByText('Tu plan está vacío')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Vaciar plan' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Ver entrenamientos' }))
    expect(screen.getByTestId('ruta-actual')).toHaveTextContent(/^\/$/)
  })

  test('lista los entrenamientos con sus sesiones y el resumen total', () => {
    precargarPlan([
      itemPlan({ sesiones: ['2026-12-01T12:00:00.000Z', '2026-12-10T12:00:00.000Z'] }),
      itemPlan({ id: 'core-abdomen', titulo: 'Core de acero', categoria: 'Core', duracionMin: 25, caloriasTotales: 90 }),
    ])
    renderApp('/mi-plan')

    const items = screen.getAllByTestId('item-plan')
    expect(items).toHaveLength(2)
    expect(within(items[0]).getByText(/2 sesiones · última: 10 dic 2026/)).toBeInTheDocument()
    expect(within(items[1]).getByText('25 min · 0 sesiones')).toBeInTheDocument()

    // Resumen: 2 entrenamientos, 2 sesiones, 40 min, 460 kcal
    const resumen = within(screen.getByLabelText('Resumen del plan'))
    expect(resumen.getByText('Entrenamientos').previousSibling).toHaveTextContent('2')
    expect(resumen.getByText('Sesiones').previousSibling).toHaveTextContent('2')
    expect(resumen.getByText('40 min')).toBeInTheDocument()
    expect(resumen.getByText('460 kcal')).toBeInTheDocument()
  })

  test('registra una sesión desde el plan', async () => {
    precargarPlan([itemPlan()])
    const { user } = renderApp('/mi-plan')
    await user.click(screen.getByRole('button', { name: 'Registrar sesión de HIIT Tabata 20/10' }))
    expect(screen.getByText(/20 min · 1 sesión · última:/)).toBeInTheDocument()
    expect(screen.getByText('230 kcal')).toBeInTheDocument()
  })

  test('quita un entrenamiento y vacía el plan', async () => {
    precargarPlan([itemPlan(), itemPlan({ id: 'otro', titulo: 'Otro' })])
    const { user } = renderApp('/mi-plan')

    await user.click(screen.getByRole('button', { name: 'Quitar HIIT Tabata 20/10' }))
    expect(screen.getAllByTestId('item-plan')).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Vaciar plan' }))
    expect(screen.getByText('Tu plan está vacío')).toBeInTheDocument()
  })

  test('el título de cada ítem enlaza al detalle', async () => {
    precargarPlan([itemPlan()])
    const { user } = renderApp('/mi-plan')
    await user.click(screen.getByRole('link', { name: 'HIIT Tabata 20/10' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'HIIT Tabata 20/10' })).toBeInTheDocument()
  })
})
