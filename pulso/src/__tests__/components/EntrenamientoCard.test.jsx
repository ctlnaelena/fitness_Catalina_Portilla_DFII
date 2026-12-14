import { render, screen } from '@testing-library/react'
import EntrenamientoCard from '../../components/entrenamientos/EntrenamientoCard.jsx'
import BadgeCategoria from '../../components/ui/BadgeCategoria.jsx'
import { renderConProveedores } from '../test-utils.jsx'

const entrenamiento = {
  id: 'core-abdomen',
  titulo: 'Core de acero',
  categoria: 'Core',
  nivel: 'Intermedio',
  duracionMin: 25,
  descripcion: 'Estabilidad del tronco',
  cantidadEjercicios: 5,
}

describe('EntrenamientoCard', () => {
  test('muestra título, categoría, duración, nivel y cantidad de ejercicios', () => {
    renderConProveedores(<EntrenamientoCard entrenamiento={entrenamiento} />)
    expect(screen.getByRole('heading', { name: 'Core de acero' })).toBeInTheDocument()
    expect(screen.getByText('Core')).toBeInTheDocument()
    expect(screen.getByText('⏱ 25 min')).toBeInTheDocument()
    expect(screen.getByText('Intermedio')).toBeInTheDocument()
    expect(screen.getByText('5 ejercicios')).toBeInTheDocument()
    expect(screen.queryByText('✓ En tu plan')).not.toBeInTheDocument()
  })

  test('enlaza al detalle y marca si está en el plan', async () => {
    const { user } = renderConProveedores(<EntrenamientoCard entrenamiento={entrenamiento} enPlan />)
    expect(screen.getByText('✓ En tu plan')).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Core de acero' }))
    expect(screen.getByTestId('ruta-actual')).toHaveTextContent('/entrenamientos/core-abdomen')
  })
})

describe('BadgeCategoria', () => {
  test('muestra el ícono de la categoría', () => {
    const { container } = render(<BadgeCategoria categoria="Ciclismo" />)
    expect(container).toHaveTextContent('🚴Ciclismo')
  })
})
