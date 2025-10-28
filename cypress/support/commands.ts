/// <reference types="cypress" />

Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('Hydration failed')) {
    return false; // prevents Cypress from failing the test
  }
});

Cypress.Commands.add('login', (
  email = Cypress.env('E2E_EMAIL'),
  password = Cypress.env('E2E_PASSWORD')
) => {
  if (!email || !password) {
    throw new Error('E2E_EMAIL or E2E_PASSWORD environment variables are not set!');
  }

  cy.session(email, () => {
    cy.visit('/login');
    cy.get('#email').clear().type(email, { log: false });
    cy.get('#password').clear().type(password, { log: false });
    cy.get('#login-submit-btn').click();
    cy.get('[data-cy="nav-icon-dashboard"]', { timeout: 15000 }).should('be.visible');
  }, {
    cacheAcrossSpecs: true,
    validate() {
      cy.visit('/');
      cy.get('[data-cy="nav-icon-dashboard"]', { timeout: 10000 }).should('be.visible');
    }
  });
});
