// Flujo 4: navegación con React Router (menú, atrás, enlaces directos, 404 y móvil).
describe('Navegación del sitio', () => {
  it('navega con el menú, la ruta de navegación y el botón atrás', () => {
    cy.abrir('/')
    cy.esperarListado()
    cy.contains('nav a', 'Mi plan').click()
    cy.contains('h1', 'Mi plan')

    cy.go('back')
    cy.contains('h1', 'Elige una rutina')

    cy.abrirEntrenamiento('Yoga de movilidad')
    cy.get('nav[aria-label="Ruta de navegación"]').contains('a', 'Entrenamientos').click()
    cy.contains('12 entrenamientos disponibles')
  })

  it('abre un enlace directo y muestra 404 en rutas inexistentes', () => {
    cy.abrir('/entrenamientos/ciclismo-fondo')
    cy.contains('h1', 'Fondo aeróbico Z2')

    cy.abrir('/entrenamientos/no-existe')
    cy.contains('No existe el entrenamiento "no-existe".')

    cy.abrir('/esta-ruta-no-existe')
    cy.contains('Página no encontrada')
    cy.contains('a', 'Volver a entrenamientos').click()
    cy.contains('12 entrenamientos disponibles')
  })

  it('usa el menú hamburguesa en pantallas de celular', () => {
    cy.viewport('iphone-x')
    cy.abrir('/')
    cy.get('button[aria-label="Abrir menú"]').click()
    cy.get('#menu-movil').contains('a', 'Mi plan').click()
    cy.contains('h1', 'Mi plan')
    cy.get('#menu-movil').should('not.exist')
  })
})
