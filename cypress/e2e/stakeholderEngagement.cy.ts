describe('Stakeholder Engagement', () => {
  beforeEach(() => {
    // Login before each test - cy.login already uses cy.session internally
    cy.login();
    
    // Mock all stakeholder engagement API endpoints that are failing with 401
    // These endpoints require authentication which isn't properly set up in the test environment
    // IMPORTANT: More specific intercepts must come BEFORE general ones
    // Note: The API methods return response.data, so we return the data directly (not wrapped)
    
    // Feedbacks overview endpoint (most specific)
    // Must match FeedbackStatics type structure
    cy.intercept('GET', '**/s3/feedbacks/overview**', {
      statusCode: 200,
      body: {
        totalFeedbacks: 0,
        pendingResponse: 0,
        avgSatisfactionScore: 0,
        positiveSentiment: 0,
        improvementsImplemented: 0,
        avgResponseTime: 0,
        positiveFeedbackVsLastMonth: {
          thisMonth: 0,
          lastMonth: 0,
          percentChange: 0
        },
        responseTimeVsLastQuarter: {
          currentQuarter: 0,
          lastQuarter: 0,
          percentImprovement: 0
        },
        followUpCompletionRate: 0,
        breakdown: {
          byStatus: {
            open: 0,
            inProgress: 0,
            resolved: 0,
            closed: 0,
            rejected: 0
          },
          byType: {
            complaint: 0,
            suggestion: 0,
            praise: 0,
            question: 0,
            bugReport: 0,
            other: 0
          }
        },
        trends: {
          thisMonth: 0,
          lastMonth: 0,
          percentChange: 0
        }
      }
    }).as('feedbacksOverview');
    
    // Analytics/Analysis endpoint (specific)
    // Must match AnalyticsData type structure
    cy.intercept('GET', '**/s3/stakeholder-interactions/analysis**', {
      statusCode: 200,
      body: {
        groupAnalysis: {
          shareholders: 0,
          investors: 0,
          employees: 0,
          customers: 0,
          suppliers: 0,
          communities: 0,
          government: 0,
          others: 0,
          other: 0
        },
        distributionAnalysis: {
          environmental: 0,
          social: 0,
          governance: 0
        }
      }
    }).as('analytics');
    
    // Incidents endpoint (specific)
    cy.intercept('GET', '**/s3/stakeholder-interactions/incidents**', {
      statusCode: 200,
      body: []
    }).as('incidents');
    
    // Dashboard/Info endpoint (specific)
    // Must match DashboardInfo type structure
    cy.intercept('GET', '**/s3/stakeholder-interactions/info**', {
      statusCode: 200,
      body: {
        total: 0,
        open: 0,
        resolved: 0,
        closed: 0,
        positive: 0,
        negative: 0,
        environmental: 0,
        social: 0,
        governance: 0,
        monthlyInfo: [] // Array of MonthlyInfo objects
      }
    }).as('stakeholderInfo');
    
    // Stakeholder interactions list (general - must come after specific ones)
    cy.intercept('GET', '**/s3/stakeholder-interactions**', {
      statusCode: 200,
      body: []
    }).as('stakeholderInteractions');
    
    // Feedbacks endpoint (general - must come after specific ones)
    cy.intercept('GET', '**/s3/feedbacks**', {
      statusCode: 200,
      body: []
    }).as('feedbacks');
    
    // Surveys/Questionnaire endpoint
    cy.intercept('GET', '**/s3/surveys**', {
      statusCode: 200,
      body: []
    }).as('surveys');
    
    // Handle refresh token endpoint (returning 404)
    cy.intercept('POST', '**/auth/refresh**', {
      statusCode: 200,
      body: {
        access_token: 'mock-access-token-12345',
        refresh_token: 'mock-refresh-token-67890',
        token_type: 'Bearer',
        expires_in: 3600
      }
    }).as('refreshToken');
    
    cy.visit('/Insights-reporting/stakeholder-engagement');
    // Wait for page to be ready - check for navigation or page content
    cy.get('[data-cy="nav-icon-dashboard"]', { timeout: 10000 }).should('exist');
    // Wait for the page title to appear (indicates page loaded)
    cy.contains('Stakeholder Engagement', { timeout: 10000 }).should('be.visible');
    // Wait for tabs to be visible
    cy.get('[data-cy="tab-dashboard"]', { timeout: 10000 }).should('be.visible');
    // Wait for the page to fully load and any initial API calls to complete
    cy.wait(2000);
  });

  it('The Dashboard tab Content Exist', () => {
    // Ensure we're on the dashboard tab (default tab)
    // Wait for the main dashboard stats to appear
    cy.contains('Total Interactions', { timeout: 15000 }).should('be.visible');
    cy.contains('Closed Interaction', { timeout: 10000 }).should('be.visible');
    cy.contains('Open Interactions', { timeout: 10000 }).should('be.visible');
  });

  it('The Stakeholder Interactions table exists in Stakeholder Interactions tab', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-interactions"]', { timeout: 10000 }).should('be.visible').click();
    // Wait for tab content to load after clicking
    cy.wait(1000);
    // Check for table - it might be empty but should exist
    cy.get('table', { timeout: 15000 }).should('exist').should('be.visible');
  });

  it('The Incidents table exists in the Incidents Management tab', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-incidents"]', { timeout: 10000 }).should('be.visible').click();
    // Wait for tab content to load after clicking
    cy.wait(1000);
    // Check for table - it might be empty but should exist
    cy.get('table', { timeout: 15000 }).should('exist').should('be.visible'); 
  });

  it('the feedback tab Content exists', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-feedback"]', { timeout: 10000 }).should('be.visible').click();
    // Wait for tab content to load after clicking
    cy.wait(1000);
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
    // Wait for tab content to load after clicking
    cy.wait(1000);
    cy.contains('Create Questionnaire', { timeout: 15000 }).should('be.visible');
  });

  it('the Interaction Analytics tab Content exists', () => {
    // Wait until tab is visible, then click
    cy.get('[data-cy="tab-analytics"]', { timeout: 10000 }).should('be.visible').click();
    // Wait for tab content to load after clicking
    cy.wait(1000);
    // Check for analytics content with appropriate timeouts
    cy.contains('Sentiment Trend Over Time', { timeout: 15000 }).should('be.visible');
    cy.contains('Stakeholder Group Distribution', { timeout: 10000 }).should('be.visible');
    cy.contains('ESG Distribution', { timeout: 10000 }).should('be.visible');
    cy.contains('Feedback by Month', { timeout: 10000 }).should('be.visible');
  });

  
});
