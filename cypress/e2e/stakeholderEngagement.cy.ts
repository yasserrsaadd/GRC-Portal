describe('Stakeholder Engagement', () => {
  beforeEach(() => {
    // Mock all API calls that might be made on this page
    cy.intercept('GET', '**/api/**', {
      statusCode: 200,
      body: { success: true, data: [] }
    }).as('apiCalls');

    // Login before each test - cy.login already uses cy.session internally
    cy.login();
    cy.visit('/Insights-reporting/stakeholder-engagement');
    // Wait for page to be ready
    cy.get('[data-cy="nav-icon-dashboard"]', { timeout: 10000 }).should('exist');
  });

  it('The Dashboard tab Content Exist', () => {
    // Wait for the main dashboard stats to appear
    cy.contains('Total Interactions', { timeout: 10000 }).should('be.visible');
    cy.contains('Closed Interaction').should('be.visible');
    cy.contains('Open Interactions').should('be.visible');
  });

  it('The Stakeholder Interactions table exists in Stakeholder Interactions tab', () => {
    // Wait until tab is visible, then click
cy.get('[data-cy="tab-interactions"]', { timeout: 10000 }).should('be.visible').click();
     cy.get('table', { timeout: 10000 }).should('exist').should('be.visible');
    });

  it('The Inidents table exists in the Incidents Manaagement tab', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-incidents"]', { timeout: 10000 }).should('be.visible').click();
    cy.get('table', { timeout: 10000 }).should('exist').should('be.visible'); 
  });

it('the feedback tab Content exists', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-feedback"]', { timeout: 10000 }).should('be.visible').click();
    cy.contains('Pending Response', { timeout: 10000 }).should('be.visible');
    cy.contains('Total Feedback Items').should('be.visible');
    cy.contains('Avg Statisfaction Score').should('be.visible');
    cy.contains('Positive Sentiment').should('be.visible');
    cy.contains('Improvements Implemented').should('be.visible');
    cy.contains('Avg Response Time').should('be.visible');
    cy.contains('Feedback Trends & Insights').should('be.visible');
    cy.contains('Follow-up completion rate').should('be.visible');
    cy.contains('Faster response time vs last quarter').should('be.visible');
    cy.contains('Positive feedback vs last month').should('be.visible');
    cy.get('table').should('exist').should('be.visible');
  });

  it('the Questionnaire tab Content exists', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-questionnaire"]', { timeout: 10000 }).should('be.visible').click();
    cy.contains('Create Questionnaire', { timeout: 10000 }).should('be.visible');
  });

  it('the Interaction Analytics tab Content exists', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-analytics"]', { timeout: 10000 }).should('be.visible').click();
    cy.contains('Sentiment Trend Over Time', { timeout: 10000 }).should('be.visible');
    cy.contains('Stakeholder Group Distribution').should('be.visible');
    cy.contains('ESG Distribution').should('be.visible');
    cy.contains('Feedback by Month').should('be.visible');


  });

  
});
