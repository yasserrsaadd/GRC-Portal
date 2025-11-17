/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable {
    /**
     * Custom command to log in a user
     * @param email - User email (defaults to E2E_EMAIL env variable)
     * @param password - User password (defaults to E2E_PASSWORD env variable)
     * @example cy.login()
     * @example cy.login('user@example.com', 'password123')
     */
    login(email?: string, password?: string): Chainable<void>;
  }
}
