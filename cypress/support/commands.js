// Custom Command: login()
// Usage: cy.login() — logs in with standard_user credentials
Cypress.Commands.add('login', () => {
  cy.get('#user-name').type('standard_user')
  cy.get('#password').type('secret_sauce')
  cy.get('#login-button').click()
})