import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ListaEjercicios from '../../components/entrenamientos/ListaEjercicios.jsx'

const ejercicios = [
  { nombre: 'Sentadilla', musculo: 'Piernas', series: 4, repeticiones: 10, duracionSeg: null, descansoSeg: 90, calorias: 50 },
  { nombre: 'Plancha', musculo: 'Core', series: 3, repeticiones: null, duracionSeg: 45, descansoSeg: 0, calorias: 20 },
]

describe('ListaEjercicios', () => {
  test('muestra series, repeticiones, descanso y calorías de cada ejercicio', () => {
    render(<ListaEjercicios ejercicios={ejercicios} />)
    expect(screen.getByText('4 × 10 reps')).toBeInTheDocument()
    expect(screen.getByText('Descanso 1 min 30 s')).toBeInTheDocument()
    expect(screen.getByText('🔥 50 kcal')).toBeInTheDocument()
    expect(screen.getByText('3 × 45 s')).toBeInTheDocument()
    expect(screen.getByText('Sin descanso')).toBeInTheDocument()
  })

  test('actualiza el progreso al marcar y desmarcar ejercicios', async () => {
    const user = userEvent.setup()
    const onCompletar = jest.fn()
    render(<ListaEjercicios ejercicios={ejercicios} onCompletar={onCompletar} />)
    const barra = screen.getByRole('progressbar', { name: 'Progreso de la sesión' })
    const [primera, segunda] = screen.getAllByRole('checkbox')

    expect(barra).toHaveAttribute('aria-valuenow', '0')
    await user.click(primera)
    expect(barra).toHaveAttribute('aria-valuenow', '50')
    expect(screen.getByText('1 de 2 completados')).toBeInTheDocument()

    await user.click(primera) // desmarcar
    expect(barra).toHaveAttribute('aria-valuenow', '0')

    await user.click(primera)
    await user.click(segunda)
    expect(barra).toHaveAttribute('aria-valuenow', '100')
    expect(onCompletar).toHaveBeenCalledTimes(1)
  })

  test('funciona sin la función onCompletar', async () => {
    render(<ListaEjercicios ejercicios={[ejercicios[0]]} />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(screen.getByText('1 de 1 completados')).toBeInTheDocument()
  })
})
