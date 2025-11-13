describe('Sidebar Navigation', () => {
  beforeEach(() => {
    // Mock all API calls that might be made when navigating
    cy.intercept('GET', '**/api/**', {
      statusCode: 200,
      body: { success: true, data: [] }
    }).as('apiCalls');

    // Login before each test - cy.login already uses cy.session internally
    cy.login();
    // Visit the home page to ensure we're on the right page
    cy.visit('/');
    // Wait for sidebar to be ready
    cy.get('[data-cy="nav-icon-dashboard"]', { timeout: 10000 }).should('be.visible');
  });

  const menuTitles = [
    'Dashboard',
    'Carbon',
    'LevelUp GRC',
    'Insights & Reporting',
    'Data Foundation',
    'Document Center',
    'GreenHub'
  ];

  menuTitles.forEach(title => {
    it(`should display ${title} when clicking its icon`, () => {
      const testId = `nav-icon-${title.toLowerCase().replace(/\s+/g, '-')}`;
      cy.get(`[data-cy="${testId}"]`).click();
      cy.contains(title).should('be.visible');
    });
  });
});
