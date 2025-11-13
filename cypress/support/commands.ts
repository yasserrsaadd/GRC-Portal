/// <reference types="cypress" />

Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('Hydration failed')) {
    return false; // prevents Cypress from failing the test
  }
  // Also ignore auth-related errors that might occur during testing
  if (err.message.includes('Failed to fetch') || err.message.includes('Network Error')) {
    return false;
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
    
    // Wait for login form to be ready
    cy.get('#email', { timeout: 10000 }).should('be.visible');
    cy.get('#password').should('be.visible');
    cy.get('#login-submit-btn').should('be.visible');
    
    // Fill in login form
    cy.get('#email').clear().type(email, { log: false });
    cy.get('#password').clear().type(password, { log: false });
    
    // Click login and wait for redirect
    cy.get('#login-submit-btn').click();
    
    // Wait a bit for the login request to process
    cy.wait(2000);
    
    // Wait for URL to change away from /login (successful login redirects to /)
    cy.url({ timeout: 20000 }).should('not.include', '/login');
    
    // Now verify we're on the home page and sidebar is visible
    cy.url().should('include', Cypress.config().baseUrl);
    cy.get('[data-cy="nav-icon-dashboard"]', { timeout: 20000 }).should('be.visible');
  }, {
    cacheAcrossSpecs: true,
    validate() {
      // For session validation, just visit home and check for the nav icon
      cy.visit('/');
      cy.get('[data-cy="nav-icon-dashboard"]', { timeout: 20000 }).should('be.visible');
    }
  });
});
