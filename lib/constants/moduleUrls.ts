/**
 * Centralized module URLs
 * Update URLs here and they will be reflected in both LaunchPad and Sidebar
 */
export const MODULE_URLS = {
  // Dashboard
  DASHBOARD: '/dashboard',
  INTELLIGENCE_HUB: '/intelligence-hub',

  // Carbon / Emissions
  EMISSIONS_CALCULATION: '/net-zero/general',
  SCOPE3_CONNECT: '/supplier',
  DECARBONISATION: '/net-zero/decarbonize',
  FINANCED_EMISSIONS: '/net-zero/financed-emissions',

  // GRC
  INTEGRATED_RISK: '/grc/integrated-risk',
  DUE_DILIGENCE: '/grc/due-diligence',
  REGULATORY_READINESS: '/Grc/regulatory-readiness',
  CHAIN_SIGHT: '/Grc/chain-sight',
  ANTI_GREENWASHING: '/Grc/anti-green-washing',
  SUSTAINABLE_SUPPLY_CHAIN: '/grc/sustainable-supply-chain',
  QAIP_MANAGEMENT: '/qaip-management',
  TIME_TRACKING: '/time-tracking',
  STRATEGY_MANAGEMENT: '/strategy-management',

  // Insights & Reporting
  SUSTAIN_360: '/Insights-Insights-reporting/greensight',
  STAKEHOLDER_ENGAGEMENT: '/Insights-reporting/stakeholder-engagement',
  MATERIALITY_ASSESSMENT: '/Insights-reporting/materiality-assessment',
  ESG_REPORTING_SUITE: '/Insights-reporting/esg-reporting-suite?tab=Framework',
  FINANCE_GUARD: '/Insights-reporting/financeguard',
  SDG_IMPACT: '/Insights-reporting/sdg-impact',

  // Data Foundation
  DATA_COLLECTION: '/data-foundation/data-collection',
  DATA_VALIDATION: '/data-foundation/data-validation',

  // Document Center
  DOC_VAULT: '/Document-Center/docvault',
  POLICY_MANAGMENT: '/Document-Center/policy-management',

  // Green Hub
  GREEN_HUB_MAIN: '/green-shield/main-page',
  GREEN_HUB_PEERS: '/green-shield/peers-community',
  GREEN_HUB_ACADEMY: '/green-shield/academy',
  GREEN_HUB_RESOURCES: '/green-shield/resources',
} as const;
