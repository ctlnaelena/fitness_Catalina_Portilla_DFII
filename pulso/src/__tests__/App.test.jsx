import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App.jsx'
import { renderApp } from './test-utils.jsx'

describe('App y navegación (React Router)', () => {
  test('App monta con HashRouter y muestra el listado', async () => {
    window.location.hash = '#/'
    render(<App />)
    expect(await screen.findByText('12 entrenamientos disponibles')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Pulso, ir al inicio' })).toBeInTheDocument()
  })

  test('navega entre vistas con el menú principal', async () => {
    const { user } = renderApp('/')
    await user.click(screen.getAllByRole('link', { name: 'Mi plan' })[0])
    expect(screen.getByRole('heading', { level: 1, name: 'Mi plan' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Mi plan' })[0]).toHaveAttribute('aria-current', 'page')

    await user.click(screen.getAllByRole('link', { name: 'Entrenamientos' })[0])
    expect(await screen.findByText('12 entrenamientos disponibles')).toBeInTheDocument()
    expect(window.scrollTo).toHaveBeenCalled()
  })

  test('el menú móvil se abre, se cierra y se cierra solo al navegar', async () => {
    const user = userEvent.setup()
    renderApp('/')
    const boton = screen.getByRole('button', { name: 'Abrir menú' })
    expect(boton).toHaveAttribute('aria-expanded', 'false')

    await user.click(boton)
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute('aria-expanded', 'true')
    expect(document.getElementById('menu-movil')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Cerrar menú' }))
    expect(document.getElementById('menu-movil')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Abrir menú' }))
    const menu = document.getElementById('menu-movil')
    await user.click(menu.querySelector('a[href="/mi-plan"]'))
    expect(document.getElementById('menu-movil')).not.toBeInTheDocument()
  })

  test('una ruta inexistente muestra la página 404', () => {
    renderApp('/ruta/que/no/existe')
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
    expect(screen.getByText('La página que buscas no existe.')).toBeInTheDocument()
  })
})
