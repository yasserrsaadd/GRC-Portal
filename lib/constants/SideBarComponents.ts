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
  TbFoldersFilled,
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
import { HiDocumentReport } from "react-icons/hi";
import { FaDatabase } from 'react-icons/fa6';
import { BiSolidLeaf } from 'react-icons/bi';
import { DashboardIcon, CarbonIcon, LevelUpGRCIcon, InsightsReportingIcon, DataFoundationIcon, DocumentCenterIcon, GreenHubIcon } from '@/public/assets/icons';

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
        url: '/dashboard/notifications',
      },

      {
        Icon: TbBrain,
        title: 'Intelligence Hub',
        url: '/intelligence-hub',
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
        url: '/net-zero/general',
      },
      {
        Icon: TbTopologyStar3,
        title: 'Scope3Connect',
        url: '/supplier',
      },
      {
        Icon: TbLeaf,
        title: 'Decarbonisation',
        url: '/net-zero/decarbonize',
      },
      {
        Icon: TbCoin,
        title: 'Financed Emissions',
        url: '/net-zero/financed-emissions',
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
        url: '/grc/integrated-risk',
      },

      {
        Icon: TbClipboardSearch,
        title: 'Due Diligence',
        url: '/grc/due-diligence',
      },
      {
        Icon: TbFileCertificate,
        title: 'Regulatory Readiness',
        url: '/Grc/regulatory-readiness',
      },
      {
        Icon: TbEyeSearch,
        title: 'ChainSight',
        url: '/Grc/chain-sight',
      },
      {
        Icon: TbGavel,
        title: 'Anti-greenwashing Rule',
        url: '/Grc/anti-green-washing',
      },
      {
        Icon: TbRecycle,
        title: 'Sustainable Supply Chain',
        url: '/grc/sustainable-supply-chain',
      },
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
        url: '/Insights-Insights-reporting/greensight',
      },
      {
        Icon: TbUsers,
        title: 'Stakeholder Engagement',
        url: '/Insights-reporting/stakeholder-engagement',
      },
      {
        Icon: TbReport,
        title: 'Materiality Assessment',
        url: '/Insights-reporting/materiality-assessment',
      },
      {
        Icon: TbReport,
        title: 'ESG Reporting Suite',
        url: '/Insights-reporting/esg-reporting-suite',
      },
      {
        Icon: TbShieldDollar,
        title: 'FinanceGuard',
        url: '/Insights-reporting/financeguard',
      },
      {
        Icon: TbTargetArrow,
        title: 'SDG & Impact',
        url: '/Insights-reporting/sdg-impact',
      },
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
        url: '/Data-foundation/data-collection',
      },
      {
        Icon: TbCircleCheck,
        title: 'Data Validation',
        url: '/net-zero/data-validation',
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
        url: '/Document-Center/docvault',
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
        url: '/green-shield/main-page',
      },
      {
        title: 'Peer Community',
        url: '/green-shield/peers-community',
      },
      {
        title: 'Academy',
        url: '/green-shield/academy',
      },
      {
        title: 'Resources',
        url: '/green-shield/resources',
      },
    ],
  },
];
