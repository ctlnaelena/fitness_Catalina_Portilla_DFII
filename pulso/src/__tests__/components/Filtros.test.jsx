import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FiltroCategorias from '../../components/entrenamientos/FiltroCategorias.jsx'
import Buscador from '../../components/entrenamientos/Buscador.jsx'

describe('FiltroCategorias', () => {
  test('marca la categoría activa y avisa al cambiar', async () => {
    const onCambio = jest.fn()
    render(<FiltroCategorias categorias={['Cardio', 'Fuerza']} activa="Fuerza" onCambio={onCambio} />)

    expect(screen.getByRole('button', { name: 'Fuerza' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Todas' })).toHaveAttribute('aria-pressed', 'false')

    await userEvent.click(screen.getByRole('button', { name: 'Cardio' }))
    await userEvent.click(screen.getByRole('button', { name: 'Todas' }))
    expect(onCambio.mock.calls).toEqual([['Cardio'], ['']])
  })
})

describe('Buscador', () => {
  test('es un input controlado', async () => {
    function Envoltorio() {
      const [valor, setValor] = useState('')
      return (
        <>
          <Buscador valor={valor} onCambio={setValor} />
          <p data-testid="eco">{valor}</p>
        </>
      )
    }
    render(<Envoltorio />)
    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar entrenamiento' }), 'yoga')
    expect(screen.getByTestId('eco')).toHaveTextContent('yoga')
  })
})
