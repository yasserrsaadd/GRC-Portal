describe('Sidebar Navigation', () => {
 beforeEach(() => {
    cy.session('default-login', () => {
      cy.login(); 
    });
    cy.visit('/'); // reload fresh page each test
  });

  beforeEach(() => {
    // optional: reset sidebar state if needed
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
