describe('Stakeholder Engagement', () => {
  beforeEach(() => {
    // Login before each test - cy.login now uses REAL API calls
    cy.login();
    
    // Use REAL API calls - don't intercept stakeholder engagement endpoints
    // This allows real data from staging to be loaded
    // Set up intercepts to WAIT for real API calls (not mock them)
    cy.intercept('GET', '**/s3/feedbacks/overview**').as('feedbacksOverview');
    cy.intercept('GET', '**/s3/stakeholder-interactions/analysis**').as('analytics');
    cy.intercept('GET', '**/s3/stakeholder-interactions/incidents**').as('incidents');
    cy.intercept('GET', '**/s3/stakeholder-interactions/info**').as('stakeholderInfo');
    cy.intercept('GET', '**/s3/stakeholder-interactions**').as('stakeholderInteractions');
    cy.intercept('GET', '**/s3/feedbacks**').as('feedbacks');
    cy.intercept('GET', '**/s3/surveys**').as('surveys');
    
    // Verify that cookies are set (they should be set by cy.login() from real auth)
    cy.getCookie('accessToken').should('exist');
    
    cy.visit('/Insights-reporting/stakeholder-engagement');
    // Wait for page to be ready - check for navigation or page content
    cy.get('[data-cy="nav-icon-dashboard"]', { timeout: 10000 }).should('exist');
    // Wait for the page title to appear (indicates page loaded)
    cy.contains('Stakeholder Engagement', { timeout: 10000 }).should('be.visible');
    // Wait for tabs to be visible
    cy.get('[data-cy="tab-dashboard"]', { timeout: 10000 }).should('be.visible');
    // Wait for the dashboard API call to complete (real API call)
    cy.wait('@stakeholderInfo', { timeout: 30000 }).then((interception) => {
      // Verify the API call was successful
      expect(interception.response?.statusCode).to.be.oneOf([200, 201]);
    });
    // Wait for spinner to disappear (content has loaded)
    cy.get('[role="status"][aria-label="Loading"]', { timeout: 15000 }).should('not.exist');
  });

  it('The Dashboard tab Content Exist', () => {
    // Ensure we're on the dashboard tab (default tab)
    // Wait for spinner to disappear (content has loaded)
    cy.get('[role="status"][aria-label="Loading"]', { timeout: 15000 }).should('not.exist');
    // Wait for the main dashboard stats to appear (using real data)
    cy.contains('Total Interactions', { timeout: 15000 }).should('be.visible');
    cy.contains('Closed Interaction', { timeout: 10000 }).should('be.visible');
    cy.contains('Open Interactions', { timeout: 10000 }).should('be.visible');
  });

  it('The Stakeholder Interactions table exists in Stakeholder Interactions tab', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-interactions"]', { timeout: 10000 }).should('be.visible').click();
    // Wait for the real API call to complete
    cy.wait('@stakeholderInteractions', { timeout: 30000 });
    // Wait for spinner to disappear (content has loaded)
    cy.get('[role="status"][aria-label="Loading"]', { timeout: 15000 }).should('not.exist');
    // Check for table - it might be empty but should exist
    cy.get('table', { timeout: 15000 }).should('exist').should('be.visible');
  });

  it('The Incidents table exists in the Incidents Management tab', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-incidents"]', { timeout: 10000 }).should('be.visible').click();
    // Wait for the real API call to complete
    cy.wait('@incidents', { timeout: 30000 });
    // Wait for spinner to disappear (content has loaded)
    cy.get('[role="status"][aria-label="Loading"]', { timeout: 15000 }).should('not.exist');
    // Check for table - it might be empty but should exist
    cy.get('table', { timeout: 15000 }).should('exist').should('be.visible'); 
  });

  it('the feedback tab Content exists', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-feedback"]', { timeout: 10000 }).should('be.visible').click();
    // Wait for both real API calls to complete (overview and feedbacks list)
    cy.wait('@feedbacksOverview', { timeout: 30000 });
    cy.wait('@feedbacks', { timeout: 30000 });
    // Wait for spinner to disappear (content has loaded)
    cy.get('[role="status"][aria-label="Loading"]', { timeout: 15000 }).should('not.exist');
    // Check for content elements with appropriate timeouts
    cy.contains('Pending Response', { timeout: 15000 }).should('be.visible');
    cy.contains('Total Feedback Items', { timeout: 10000 }).should('be.visible');
    cy.contains('Avg Statisfaction Score', { timeout: 10000 }).should('be.visible');
    cy.contains('Positive Sentiment', { timeout: 10000 }).should('be.visible');
    cy.contains('Improvements Implemented', { timeout: 10000 }).should('be.visible');
    cy.contains('Avg Response Time', { timeout: 10000 }).should('be.visible');
    cy.contains('Feedback Trends & Insights', { timeout: 10000 }).should('be.visible');
    cy.contains('Follow-up completion rate', { timeout: 10000 }).should('be.visible');
    cy.contains('Faster response time vs last quarter', { timeout: 10000 }).should('be.visible');
    cy.contains('Positive feedback vs last month', { timeout: 10000 }).should('be.visible');
    cy.get('table', { timeout: 10000 }).should('exist').should('be.visible');
  });

  it('the Questionnaire tab Content exists', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-questionnaire"]', { timeout: 10000 }).should('be.visible').click();
    // Wait for the real API call to complete
    cy.wait('@surveys', { timeout: 30000 });
    // Wait for spinner to disappear (content has loaded)
    cy.get('[role="status"][aria-label="Loading"]', { timeout: 15000 }).should('not.exist');
    cy.contains('Create Questionnaire', { timeout: 15000 }).should('be.visible');
  });

  it('the Interaction Analytics tab Content exists', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-analytics"]', { timeout: 10000 }).should('be.visible').click();
    // Wait for the real API call to complete
    cy.wait('@analytics', { timeout: 30000 });
    // Wait for spinner to disappear (content has loaded)
    cy.get('[role="status"][aria-label="Loading"]', { timeout: 15000 }).should('not.exist');
    // Check for analytics content with appropriate timeouts
    cy.contains('Sentiment Trend Over Time', { timeout: 15000 }).should('be.visible');
    cy.contains('Stakeholder Group Distribution', { timeout: 10000 }).should('be.visible');
    cy.contains('ESG Distribution', { timeout: 10000 }).should('be.visible');
    cy.contains('Feedback by Month', { timeout: 10000 }).should('be.visible');
  });

  
});
