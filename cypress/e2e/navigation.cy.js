describe('Navigation & Form Tests - SauceDemo', () => {

  // Navigation Test 1: Click menu link and assert correct page
  it('Navigation Test 1: About link should open correct page', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('#react-burger-menu-btn').click()
    cy.get('#about_sidebar_link').click()
    cy.url().should('include', 'saucelabs.com')
  })

  // Navigation Test 2: Visit 2 pages and check headings
  it('Navigation Test 2: Products and cart page should have correct headings', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('.title').should('have.text', 'Products')
    cy.get('.shopping_cart_link').click()
    cy.get('.title').should('have.text', 'Your Cart')
  })

  // Form Test 1: Fill checkout form and assert result
  it('Form Test 1: Checkout form should proceed successfully', () => {
    cy.visit('https://www.saucedemo.com')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('.btn_primary').first().click()
    cy.get('.shopping_cart_link').click()
    cy.get('#checkout').click()
    cy.get('#first-name').type('Ali')
    cy.get('#last-name').type('Khan')
    cy.get('#postal-code').type('54000')
    cy.get('#continue').click()
    cy.get('.title').should('have.text', 'Checkout: Overview')
  })

})