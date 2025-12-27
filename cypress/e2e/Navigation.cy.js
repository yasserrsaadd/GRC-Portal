describe('Sidebar Navigation', () => {
  beforeEach(() => {
    // Login before each test - cy.login already uses cy.session internally
    // Do this FIRST before setting up any intercepts to avoid interfering with auth
    cy.login();
    
    // Verify cookies are set after login
    cy.getCookie('accessToken').should('exist');
    
    // Mock API calls that might be made when navigating (but exclude auth endpoints)
    // Don't intercept auth endpoints as they're needed for real authentication
    cy.intercept('GET', '**/api/**', (req) => {
      // Skip intercepting auth endpoints
      if (req.url.includes('/auth/')) {
        return; // Let auth requests pass through
      }
      req.reply({
        statusCode: 200,
        body: { success: true, data: [] }
      });
    }).as('apiCalls');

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
