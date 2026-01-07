describe('Side Menu Navigation Tests', () => {

  beforeEach(() => {
    cy.visit('http://localhost:1234')
  })

  it('navigates to Card Set page when clicking Card Set', () => {
    cy.contains('Card Set').click()
    cy.url().should('include', '/card-set')
    cy.contains('Card Set').should('be.visible')
  })

  it('navigates to About page when clicking About', () => {
    cy.contains('About').click()
    cy.url().should('include', '/about')
    cy.contains('About').should('be.visible')
  })

  it('navigates to Home page when clicking Home', () => {
    cy.contains('Home').click()
    cy.url().should('include', '/')
    cy.contains('Home').should('be.visible')
  })

})
