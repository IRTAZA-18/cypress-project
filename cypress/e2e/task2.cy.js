describe('Task 2 - Assertions, Aliases & Custom Commands', () => {

  // beforeEach hook - runs before every test automatically
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com')
    cy.login()
  })

  // Assertion 1: Check element is visible
  it('Assertion 1: Products title should be visible', () => {
    cy.get('.title')
      .should('be.visible')
  })

  // Assertion 2: Check element has correct text
  it('Assertion 2: Products title should have correct text', () => {
    cy.get('.title')
      .should('have.text', 'Products')
  })
  
// Assertion 3: Check element has correct attribute
  it('Assertion 3: Login button should have correct type attribute', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('#login-button')
      .should('have.attr', 'type', 'submit')
  })

  // Negative Assertion: Element should NOT exist
  it('Negative Assertion: Error message should not exist on successful login', () => {
    cy.get('[data-test="error"]')
      .should('not.exist')
  })

  // Alias Practice: Save element and reuse it
  it('Alias Practice: Save cart button as alias and click it', () => {
    cy.get('.shopping_cart_link').as('cartButton')
    cy.get('@cartButton').should('be.visible')
    cy.get('@cartButton').click()
    cy.get('.title').should('have.text', 'Your Cart')
  })

})