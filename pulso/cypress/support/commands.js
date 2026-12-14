// Comandos personalizados reutilizables en las pruebas E2E.

// Abre la app en una ruta (HashRouter) y espera a que el backend mock responda.
Cypress.Commands.add('abrir', (ruta = '/') => {
  cy.visit(`/#${ruta}`)
})

// Espera a que carguen las tarjetas del listado (API REST).
Cypress.Commands.add('esperarListado', () => {
  cy.get('[data-testid="entrenamiento-card"]').should('have.length.greaterThan', 0)
})

// Desde el listado, abre el detalle de un entrenamiento por su título.
Cypress.Commands.add('abrirEntrenamiento', (titulo) => {
  cy.contains('[data-testid="entrenamiento-card"] a', titulo).click()
  cy.contains('h1', titulo).should('be.visible')
})
