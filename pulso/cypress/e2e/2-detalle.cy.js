// Flujo 2: el usuario abre un entrenamiento y sigue la sesión (API GraphQL mock).
describe('Detalle de un entrenamiento', () => {
  it('muestra ejercicios, repeticiones y calorías obtenidos por GraphQL', () => {
    cy.abrir('/')
    cy.esperarListado()
    cy.abrirEntrenamiento('Fuerza tren superior')

    cy.url().should('include', '/entrenamientos/fuerza-tren-superior')
    cy.contains('45 min')
    cy.contains('215 kcal')
    cy.contains('Press de banca con mancuernas')
    cy.contains('4 × 10 reps')
    cy.contains('🔥 50 kcal')
    cy.get('input[type="checkbox"]').should('have.length', 6)
  })

  it('marca los ejercicios y la barra de progreso llega al 100%', () => {
    cy.abrir('/entrenamientos/hiit-tabata')
    cy.get('[role="progressbar"]').should('have.attr', 'aria-valuenow', '0')

    cy.get('input[type="checkbox"]').first().check()
    cy.get('[role="progressbar"]').should('have.attr', 'aria-valuenow', '25')
    cy.contains('1 de 4 completados')

    cy.get('input[type="checkbox"]').check()
    cy.get('[role="progressbar"]').should('have.attr', 'aria-valuenow', '100')
    cy.contains('¡Completaste todos los ejercicios!')
  })
})
