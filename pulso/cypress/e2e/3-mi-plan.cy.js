// Flujo 3: el usuario registra sesiones y sigue su plan de entrenamiento.
describe('Registrar y seguir mi plan', () => {
  it('registra una sesión desde el detalle y la ve en Mi plan', () => {
    cy.abrir('/entrenamientos/core-abdomen')
    cy.contains('Aún no está en tu plan')
    cy.contains('button', 'Registrar sesión completada').click()
    cy.contains('En tu plan · 1 sesión registrada')
    cy.get('[data-testid="contador-plan"]').should('have.text', '1')

    cy.contains('nav a', 'Mi plan').click()
    cy.url().should('include', '/mi-plan')
    cy.get('[data-testid="item-plan"]').should('have.length', 1).and('contain', 'Core de acero').and('contain', '1 sesión')
    cy.contains('dd', '90 kcal')
  })

  it('suma sesiones, mantiene el plan al recargar y permite quitarlo', () => {
    cy.abrir('/entrenamientos/hiit-express')
    cy.contains('button', 'Agregar a mi plan').click()
    cy.abrir('/mi-plan')

    cy.contains('button', '+ Sesión').click().click()
    cy.get('[data-testid="item-plan"]').should('contain', '2 sesiones')
    cy.contains('dd', '30 min') // 2 sesiones × 15 min

    cy.reload()
    cy.get('[data-testid="item-plan"]').should('contain', '2 sesiones')

    cy.contains('button', 'Quitar').click()
    cy.contains('Tu plan está vacío')
  })
})
