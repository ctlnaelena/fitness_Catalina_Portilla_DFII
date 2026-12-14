import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Cargando, Esqueleto, MensajeError, SinResultados } from '../../components/ui/Estados.jsx'

describe('componentes de estado', () => {
  test('Cargando muestra un texto por defecto o personalizado', () => {
    const { rerender } = render(<Cargando />)
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…')
    rerender(<Cargando texto="Un momento" />)
    expect(screen.getByRole('status')).toHaveTextContent('Un momento')
  })

  test('Esqueleto dibuja la cantidad indicada de tarjetas', () => {
    render(<Esqueleto cantidad={3} />)
    expect(screen.getAllByTestId('esqueleto')).toHaveLength(3)
  })

  test('MensajeError muestra el error y ejecuta "Reintentar"', async () => {
    const onReintentar = jest.fn()
    render(<MensajeError error={new Error('Sin conexión')} onReintentar={onReintentar} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Sin conexión')
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(onReintentar).toHaveBeenCalledTimes(1)
  })

  test('MensajeError sin onReintentar no muestra el botón', () => {
    render(<MensajeError error={new Error('x')} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  test('SinResultados muestra título y contenido opcional', () => {
    const { rerender } = render(<SinResultados titulo="Nada por aquí">Detalle</SinResultados>)
    expect(screen.getByText('Nada por aquí')).toBeInTheDocument()
    expect(screen.getByText('Detalle')).toBeInTheDocument()
    rerender(<SinResultados titulo="Solo título" />)
    expect(screen.queryByText('Detalle')).not.toBeInTheDocument()
  })
})
