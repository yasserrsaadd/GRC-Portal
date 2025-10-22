/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//// cypress/support/commands.ts


Cypress.Commands.add('login', (
  email = Cypress.env('E2E_EMAIL'), 
  password = Cypress.env('E2E_PASSWORD')
) => {
  // Using email as session ID to avoid "session already exists" errors
  cy.session(email, () => {
    // 1 Visit login page
    cy.visit('/login');

    // 2 Type credentials
    cy.get('#email').clear().type(email, { log: false });
    cy.get('#password').clear().type(password, { log: false });

    // 3 Click submit
    cy.get('#login-submit-btn').click();

    // 4 Wait for any element that confirms successful login
    cy.get('[data-cy="nav-icon-dashboard"]', { timeout: 15000 }).should('be.visible');
  }, {
    cacheAcrossSpecs: true, // keep session valid across spec files
    validate() {
      // Make sure session still valid when reused
      cy.visit('/');
      cy.get('[data-cy="nav-icon-dashboard"]', { timeout: 10000 }).should('be.visible');
    }
  });
});


// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }