import { CarbonIcon, DashboardIcon, DataFoundationIcon, DocumentCenterIcon, GreenHubIcon, InsightsReportingIcon, LevelUpGRCIcon } from '@/public/assets/icons';
import type { ComponentType } from 'react';
import { RiSafe3Fill } from 'react-icons/ri';
import {
  TbBrain,
  TbCalculatorFilled,
  TbCircleCheck,
  TbClipboardSearch,
  TbCoin,
  TbDatabaseImport,
  TbEyeSearch,
  TbFileCertificate,
  TbGavel,
  TbLeaf,
  TbRecycle,
  TbReport,
  TbReportSearch,
  TbShieldDollar,
  TbTargetArrow,
  TbTopologyStar3,
  TbUsers,
  TbView360Arrow
} from 'react-icons/tb';
import { MODULE_URLS } from './moduleUrls';

type IconComponent = ComponentType<Record<string, unknown>>;

interface MenuLink {
  Icon?: IconComponent;
  title: string;
  url: string;
}

export interface MenuSection {
  menuTitle: string;
  systemIcon: IconComponent;
  isActive: boolean;
  menuLinks: MenuLink[];
}

export const GetStart: MenuSection[] = [
  {
    menuTitle: 'Dashboard',
    systemIcon: DashboardIcon,
    isActive: true,
    menuLinks: [
      {
        title: 'Your Dashboard',
        url: MODULE_URLS.DASHBOARD,
      },

      {
        Icon: TbBrain,
        title: 'Intelligence Hub',
        url: MODULE_URLS.INTELLIGENCE_HUB,
      },
    ],
  },
  {
    menuTitle: 'Carbon',
    systemIcon: CarbonIcon,
    isActive: false,
    menuLinks: [
      {
        Icon: TbCalculatorFilled,
        title: 'Emissions Calculation',
        url: MODULE_URLS.EMISSIONS_CALCULATION,
      },
      {
        Icon: TbTopologyStar3,
        title: 'Scope3Connect',
        url: MODULE_URLS.SCOPE3_CONNECT,
      },
      {
        Icon: TbLeaf,
        title: 'Decarbonisation',
        url: MODULE_URLS.DECARBONISATION,
      },
      {
        Icon: TbCoin,
        title: 'Financed Emissions',
        url: MODULE_URLS.FINANCED_EMISSIONS,
      },
    ],
  },
  //Levelup GRC
  {
    menuTitle: 'LevelUp GRC',
    systemIcon: LevelUpGRCIcon,
    isActive: false,
    menuLinks: [
      {
        Icon: TbReportSearch,
        title: 'Integrated Risk & Audit',
        url: MODULE_URLS.INTEGRATED_RISK,
      },

      {
        Icon: TbClipboardSearch,
        title: 'Due Diligence',
        url: MODULE_URLS.DUE_DILIGENCE,
      },
      {
        Icon: TbFileCertificate,
        title: 'Regulatory Readiness',
        url: MODULE_URLS.REGULATORY_READINESS,
      },
      // {
      //   Icon: TbEyeSearch,
      //   title: 'ChainSight',
      //   url: MODULE_URLS.CHAIN_SIGHT,
      // },
      // {
      //   Icon: TbGavel,
      //   title: 'Anti-greenwashing Rule',
      //   url: MODULE_URLS.ANTI_GREENWASHING,
      // },
      {
        Icon: TbRecycle,
        title: 'Sustainable Supply Chain',
        url: MODULE_URLS.SUSTAINABLE_SUPPLY_CHAIN,
      },
      {
        title: 'Strategy Management',
        url: MODULE_URLS.STRATEGY_MANAGEMENT,
      }
    ],
  },

  // Reporting
  {
    menuTitle: 'Insights & Reporting',
    systemIcon: InsightsReportingIcon,
    isActive: false,
    menuLinks: [
      {
        Icon: TbView360Arrow,
        title: 'Sustain360',
        url: MODULE_URLS.SUSTAIN_360,
      },
      {
        Icon: TbUsers,
        title: 'Stakeholder Engagement',
        url: MODULE_URLS.STAKEHOLDER_ENGAGEMENT,
      },
      {
        Icon: TbReport,
        title: 'Materiality Assessment',
        url: MODULE_URLS.MATERIALITY_ASSESSMENT,
      },
      {
        Icon: TbReport,
        title: 'ESG Reporting Suite',
        url: MODULE_URLS.ESG_REPORTING_SUITE,
      },
      {
        Icon: TbShieldDollar,
        title: 'FinanceGuard',
        url: MODULE_URLS.FINANCE_GUARD,
      },
      // {
      //   Icon: TbTargetArrow,
      //   title: 'SDG & Impact',
      //   url: MODULE_URLS.SDG_IMPACT,
      // },
    ],
  },
  // Data Foundation
  {
    menuTitle: 'Data Foundation',
    systemIcon: DataFoundationIcon,
    isActive: false,
    menuLinks: [
      {
        Icon: TbDatabaseImport,
        title: 'Data Collection',
        url: MODULE_URLS.DATA_COLLECTION,
      },
      {
        Icon: TbCircleCheck,
        title: 'Data Validation',
        url: MODULE_URLS.DATA_VALIDATION,
      },
    ],
  },

  // Document Center
  {
    menuTitle: 'Document Center',
    systemIcon: DocumentCenterIcon,
    isActive: false,
    menuLinks: [
      {
        Icon: RiSafe3Fill,
        title: 'DocVault',
        url: MODULE_URLS.DOC_VAULT,
      },
      {
        Icon: TbFileCertificate,
        title: 'Policy Management',
        url: '/Document-Center/policy-management',
      },
    ],
  },

  // Green Hub
  {
    menuTitle: 'GreenHub',
    systemIcon: GreenHubIcon,
    isActive: false,
    menuLinks: [
      {
        title: 'Your GreenHub',
        url: MODULE_URLS.GREEN_HUB_MAIN,
      },
      {
        title: 'Peer Community',
        url: MODULE_URLS.GREEN_HUB_PEERS,
      },
      {
        title: 'Academy',
        url: MODULE_URLS.GREEN_HUB_ACADEMY,
      },
      {
        title: 'Resources',
        url: MODULE_URLS.GREEN_HUB_RESOURCES,
      },
    ],
  },
];
