import { MODULE_URLS } from '@/lib/constants/moduleUrls';
import {
  AntiGreenwashingHomeIcon,
  BoardGovernanceHomeIcon,
  ChainSightIcon,
  ConnectorsHomeIcon,
  DecarbonisationHomeIcon,
  DocVaultHomeIcon,
  DoubleMaterialityHomeIcon,
  EmissionsCalculationHomeIcon,
  ESGDueDiligenceHomeIcon,
  FinancedEmissionsHomeIcon,
  FinanceGuardIcon,
  GreenSightHomeIcon,
  IntegratedBcdrpHomeIcon,
  IntegratedRiskHomeIcon,
  NewIssbReportingSuiteIcon,
  SDGAlignmentHomeIcon,
  StakeholderEngagementHomeIcon,
  StrategyManagementHomeIcon,
  SupplyChainHomeIcon
} from '@/public/assets/launchPadIcons';
import type React from 'react';
import { useState } from 'react';
import { BiSolidTimeFive } from 'react-icons/bi';
import { BsClipboardDataFill } from 'react-icons/bs';
import { FaClipboardCheck } from 'react-icons/fa';
import { FiGlobe } from "react-icons/fi";
import { IoMdStar, IoMdStarOutline } from 'react-icons/io';
import { LuShieldCheck } from "react-icons/lu";
import { MdPolicy } from 'react-icons/md';
import { SlLayers } from "react-icons/sl";
import ModulCard from '../ModulCard/ModulCard';


interface LaunchPadModulesProps {
  activeCategory: string | null;
  setActiveCategory: (category: string | null) => void;
}

const cards = [
  {
    icon: <LuShieldCheck />,
    title: "GRC",
    active: "bg-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary",
    textColor: "text-primary",
  },
  {
    icon: <FiGlobe />,
    title: "Sustainability",
    active: "bg-success",
    bgColor: "bg-success/10",
    borderColor: "border-success",
    textColor: "text-success",
  },
  {
    icon: <SlLayers />,
    title: "Supply & Resilience",
    active: "bg-warning",
    bgColor: "bg-warning/10",
    borderColor: "border-warning",
    textColor: "text-warning",
  }
];

const modulesData = [
  {
    id: 1,
    title: "Integrated Risk Management",
    subtitle: "Holistic risk & resilience",
    icon: <IntegratedRiskHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: MODULE_URLS.INTEGRATED_RISK,
    own: true
  },
  {
    id: 2,
    title: "Strategy Management",
    subtitle: "Strategic initiatives amplified",
    icon: <StrategyManagementHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: "/strategy-management",
    own: false
  },
  {
    id: 3,
    title: "Board Governance",
    subtitle: "Protected board portal",
    icon: <BoardGovernanceHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: "grc/board-governance",
    own: true
  },
  {
    id: 4,
    title: "Regulatory Readiness",
    subtitle: "ESG & CSRD compliance",
    icon: <FaClipboardCheck size={24} />,
    // icon: <CSRDReadinessHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: MODULE_URLS.REGULATORY_READINESS,
    own: false
  },
  // {
  //   id: 5,
  //   title: "Anti-greenwashing Rule",
  //   subtitle: "Assurance & claims",
  //   icon: <AntiGreenwashingHomeIcon />,
  //   category: ["Module", "GRC"],
  //   fullCategoryNames: ["Module", "GRC"],
  //   link: MODULE_URLS.ANTI_GREENWASHING,
  //   own: true
  // },
  {
    id: 6,
    title: "Due Diligence",
    subtitle: "Third-party diligence",
    icon: <ESGDueDiligenceHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: MODULE_URLS.DUE_DILIGENCE,
    own: false
  },
  {
    id: 7,
    title: "Emissions Calculation",
    subtitle: "Track & calculate carbon footprint",
    icon: <EmissionsCalculationHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: MODULE_URLS.EMISSIONS_CALCULATION,
    own: true
  },
  {
    id: 8,
    title: "Scope3Connect",
    subtitle: "Manage Scope 3 emissions data",
    icon: <ConnectorsHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: MODULE_URLS.SCOPE3_CONNECT,
    own: false
  },
  {
    id: 9,
    title: "Decarbonisation",
    subtitle: "Plan & track scenario reduction",
    icon: <DecarbonisationHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: MODULE_URLS.DECARBONISATION,
    own: true
  },
  {
    id: 10,
    title: "Financed Emissions",
    subtitle: "PCF-aligned emissions analysis",
    icon: <FinancedEmissionsHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: MODULE_URLS.FINANCED_EMISSIONS,
    own: false
  },
  {
    id: 11,
    title: "Sustain360",
    subtitle: "AI-powered ESG performance insights",
    icon: <GreenSightHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: MODULE_URLS.SUSTAIN_360,
    own: true
  },
  {
    id: 12,
    title: "Stakeholder Engagement",
    subtitle: "Engage stakeholders effectively",
    icon: <StakeholderEngagementHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: MODULE_URLS.STAKEHOLDER_ENGAGEMENT,
    own: false
  },
  {
    id: 13,
    title: "Materiality Assessment",
    subtitle: "Identify & prioritize ESG topics",
    icon: <DoubleMaterialityHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: MODULE_URLS.MATERIALITY_ASSESSMENT,
    own: true
  },
  {
    id: 14,
    title: "ESG Reporting Suite",
    subtitle: "Streamline reporting frameworks",
    icon: <NewIssbReportingSuiteIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: MODULE_URLS.ESG_REPORTING_SUITE,
    own: false
  },
  // {
  //   id: 15,
  //   title: "SDG & Impact",
  //   subtitle: "Align & contribute to UN SDGs",
  //   icon: <SDGAlignmentHomeIcon />,
  //   category: ["Module", "Sustainability"],
  //   fullCategoryNames: ["Module", "Sustainability"],
  //   link: MODULE_URLS.SDG_IMPACT,
  //   own: true
  // },
  {
    id: 16,
    title: "FinanceGuard",
    subtitle: "PCAF/EP aligned assessments",
    icon: <FinanceGuardIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: MODULE_URLS.FINANCE_GUARD,
    own: false
  },
  {
    id: 17,
    title: "Integrated BCDRP",
    subtitle: "Continuity & recovery planning",
    icon: <IntegratedBcdrpHomeIcon />,
    category: ["Module", "Supply"],
    fullCategoryNames: ["Module", "Supply & Resilience"],
    link: "",
    own: true
  },
  {
    id: 18,
    title: "Sustainable Supply Chain",
    subtitle: "Multi-framework assessment",
    icon: <SupplyChainHomeIcon />,
    category: ["Module", "Supply"],
    fullCategoryNames: ["Module", "Supply & Resilience"],
    link: MODULE_URLS.SUSTAINABLE_SUPPLY_CHAIN,
    own: false
  },
  // {
  //   id: 19,
  //   title: "ChainSight",
  //   subtitle: "GRC & ESG supply chain",
  //   icon: <ChainSightIcon />,
  //   category: ["Module", "Supply"],
  //   fullCategoryNames: ["Module", "Supply & Resilience"],
  //   link: MODULE_URLS.CHAIN_SIGHT,
  //   own: true
  // },
  {
    id: 20,
    title: "DocVault",
    subtitle: "Document vault & procedures",
    icon: <DocVaultHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: MODULE_URLS.DOC_VAULT,
    own: false
  },
  {
    id: 21,
    title: "QAIP Management",
    subtitle: "Smart conformance",
    icon: <BsClipboardDataFill />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: MODULE_URLS.QAIP_MANAGEMENT,
    own: true
  },
  {
    id: 22,
    title: "Time Tracking",
    subtitle: "Time & utilisation",
    icon: <BiSolidTimeFive />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: MODULE_URLS.TIME_TRACKING,
    own: false
  },
  {
    id: 23,
    title: "Policy Management",
    subtitle: "Policy & Procedures Center",
    icon: <MdPolicy />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: MODULE_URLS.POLICY_MANAGMENT,
    own: false
  },
];

const LaunchPadModules: React.FC<LaunchPadModulesProps> = ({ activeCategory, setActiveCategory }) => {
  const [filterOwn, setFilterOwn] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mt-9 mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-1">All Modules</h2>
          <p className="text-base">Filter by category or search to find what you need fast</p>
        </div>

        {/* buttons */}
        <div className="flex gap-3 text-sm font-semibold">
          <button
            title="Own"
            className={`flex items-center gap-2 px-3 py-2 rounded-full border border-border-main shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer bg-background ${filterOwn ? 'from-warning to-warning/40' : ' from-bg to-bg-light'}`}
            style={{
              fontWeight: 500
            }}
            onClick={() => setFilterOwn((value) => !value)}
          >
            {filterOwn ? <IoMdStar className="text-xl text-warning" /> : <IoMdStarOutline className="text-xl" />}
            <span className={`font-semibold ${filterOwn ? 'text-warning' : ''}`}>Own</span>
          </button>

          <button
            title="All"
            className={`${activeCategory == null ? 'bg-primary text-white' : 'bg-transparent text-primary hover:bg-primary/10'} flex items-center gap-3 px-4 py-1 border-primary border-2 rounded-full transition-all duration-200 cursor-pointer`}
            onClick={() => {
              setActiveCategory(null);
            }}
          >
            All
          </button>


          {cards.map(({ title,
            bgColor,
            borderColor,
            textColor,
            active,
            icon }, index) => {
            return (
              <button
                key={index}
                title={title}
                className={`
                  ${title == activeCategory ? active : bgColor}
                  ${borderColor}
                  ${title == activeCategory ? 'text-white' : textColor}
                  flex items-center gap-2 px-3 rounded-full border-2 transition-all duration-200 hover:shadow-md cursor-pointer`}
                onClick={() => {
                  setActiveCategory(title);
                }}
              >
                <div>
                  {icon}
                </div>
                <div>
                  {title}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {
          modulesData.filter(module => {
            const matchesCategory = !activeCategory || module.fullCategoryNames.includes(activeCategory);
            const matchesOwnership = !filterOwn || module.own;

            return matchesCategory && matchesOwnership;
          }).map((module, index) => (
            <ModulCard
              module={module}
              key={index}
            />
          ))
        }
      </div>
    </div>
  )
}

export default LaunchPadModules