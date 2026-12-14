// Flujo 1: el usuario explora el listado de entrenamientos (API REST mock).
describe('Listado de entrenamientos', () => {
  beforeEach(() => {
    cy.abrir('/')
    cy.esperarListado()
  })

  it('muestra todos los entrenamientos con título, duración y categoría', () => {
    cy.contains('12 entrenamientos disponibles')
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 12)
    cy.get('[data-testid="entrenamiento-card"]')
      .first()
      .within(() => {
        cy.get('h3').should('not.be.empty')
        cy.contains('⏱')
        cy.contains(/Cardio|Fuerza|HIIT|Core|Flexibilidad|Ciclismo/)
      })
  })

  it('filtra por categoría y vuelve a mostrar todas', () => {
    cy.contains('button', 'Fuerza').click()
    cy.contains('3 entrenamientos disponibles')
    cy.get('[data-testid="entrenamiento-card"]').each((card) => {
      cy.wrap(card).should('contain', 'Fuerza')
    })
    cy.url().should('include', 'categoria=Fuerza')

    cy.contains('button', 'Todas').click()
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 12)
  })

  it('busca por texto y muestra el mensaje sin resultados', () => {
    cy.get('input[type="search"]').type('yoga')
    cy.contains('1 entrenamiento disponible')
    cy.contains('[data-testid="entrenamiento-card"]', 'Yoga de movilidad')

    cy.get('input[type="search"]').clear().type('natacion')
    cy.contains('No hay entrenamientos con esos filtros')
  })
})
