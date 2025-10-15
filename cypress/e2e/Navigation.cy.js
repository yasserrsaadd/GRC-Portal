describe('Sidebar Menu Titles', () => {
  beforeEach(() => {
    cy.visit('/'); 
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

      // Click the menu icon
      cy.get(`[data-cy="${testId}"]`).click();

      // Assert that the menuTitle is visible in the sidebar
      cy.contains(title).should('be.visible');
    });
  });
});
