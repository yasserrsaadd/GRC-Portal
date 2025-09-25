import {
  IntegratedRiskHomeIcon,
  StrategyManagementHomeIcon,
  BoardGovernanceHomeIcon,
  CSRDReadinessHomeIcon,
  AntiGreenwashingHomeIcon,
  ESGDueDiligenceHomeIcon,
  EmissionsCalculationHomeIcon,
  ConnectorsHomeIcon,
  DecarbonisationHomeIcon,
  FinancedEmissionsHomeIcon,
  GreenSightHomeIcon,
  StakeholderEngagementHomeIcon,
  DoubleMaterialityHomeIcon,
  NewIssbReportingSuiteIcon,
  SDGAlignmentHomeIcon,
  FinanceGuardIcon,
  IntegratedBcdrpHomeIcon,
  SupplyChainHomeIcon,
  ChainSightIcon,
  DocVaultHomeIcon

} from '@/public/assets/launchPadIcons';
import Link from 'next/link';
import React from 'react'
import { FaClipboardCheck } from 'react-icons/fa';
import { FiGlobe } from "react-icons/fi";
import { IoMdStar, IoMdStarOutline } from 'react-icons/io';
import { LuShieldCheck } from "react-icons/lu";
import { SlLayers } from "react-icons/sl";


interface LaunchPadModulesProps {
  activeCategory: string | null;
  setActiveCategory: (category: string | null) => void;
}

const cards = [
  {
    icon: <LuShieldCheck />,
    title: "GRC",
    bgColor: "bg-[var(--brand-50)]",
    textColor: "text-[var(--brand-700)]",
    borderColor: "border-[var(--brand-700)]"
  },
  {
    icon: <FiGlobe />,
    title: "Sustainability",
    bgColor: "bg-[var(--success-100)]",
    textColor: "text-[var(--success-700)]",
    borderColor: "border-[var(--success-600)]",
  },
  {
    icon: <SlLayers />,
    title: "Supply & Resilience",
    bgColor: "bg-[var(--warning-50)]",
    textColor: "text-[var(--warning-500)]",
    borderColor: "border-[var(--warning-300)]"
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
    link: "/grc/integrated-risk-management"
  },
  {
    id: 2,
    title: "Strategy Management",
    subtitle: "Strategic initiatives amplified",
    icon: <StrategyManagementHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: ""
  },
  {
    id: 3,
    title: "Board Governance",
    subtitle: "Protected board portal",
    icon: <BoardGovernanceHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: ""
  },
  {
    id: 4,
    title: "Regulatory Readiness",
    subtitle: "ESG & CSRD compliance",
    icon: <FaClipboardCheck size={24}/>,
    // icon: <CSRDReadinessHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: ""
  },
  {
    id: 5,
    title: "Anti-greenwashing Rule",
    subtitle: "Assurance & claims",
    icon: <AntiGreenwashingHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: ""
  },
  {
    id: 6,
    title: "Due Diligence",
    subtitle: "Third-party diligence",
    icon: <ESGDueDiligenceHomeIcon />,
    category: ["Module", "GRC"],
    fullCategoryNames: ["Module", "GRC"],
    link: ""
  },
  {
    id: 7,
    title: "Emissions Calculation",
    subtitle: "Track & calculate carbon footprint",
    icon: <EmissionsCalculationHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: ""
  },
  {
    id: 8,
    title: "Scope3Connect",
    subtitle: "Manage Scope 3 emissions data",
    icon: <ConnectorsHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: ""
  },
  {
    id: 9,
    title: "Decarbonisation",
    subtitle: "Plan & track scenario reduction",
    icon: <DecarbonisationHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: ""
  },
  {
    id: 10,
    title: "Financed Emissions",
    subtitle: "PCF-aligned emissions analysis",
    icon: <FinancedEmissionsHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: ""
  },
  {
    id: 11,
    title: "Sustain360",
    subtitle: "AI-powered ESG performance insights",
    icon: <GreenSightHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: ""
  },
  {
    id: 12,
    title: "Stakeholder Engagement",
    subtitle: "Engage stakeholders effectively",
    icon: <StakeholderEngagementHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: ""
  },
  {
    id: 13,
    title: "Materiality Assessment",
    subtitle: "Identify & prioritize ESG topics",
    icon: <DoubleMaterialityHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: ""
  },
  {
    id: 14,
    title: "ESG Reporting Suite",
    subtitle: "Streamline reporting frameworks",
    icon: <NewIssbReportingSuiteIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: ""
  },
  {
    id: 15,
    title: "SDG & Impact",
    subtitle: "Align & contribute to UN SDGs",
    icon: <SDGAlignmentHomeIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: ""
  },
  {
    id: 16,
    title: "FinanceGuard",
    subtitle: "PCAF/EP aligned assessments",
    icon: <FinanceGuardIcon />,
    category: ["Module", "Sustainability"],
    fullCategoryNames: ["Module", "Sustainability"],
    link: ""
  },
  {
    id: 17,
    title: "Integrated BCDRP",
    subtitle: "Continuity & recovery planning",
    icon: <IntegratedBcdrpHomeIcon />,
    category: ["Module", "Supply"],
    fullCategoryNames: ["Module", "Supply & Resilience"],
    link: ""
  },
  {
    id: 18,
    title: "Sustainable Supply Chain",
    subtitle: "Multi-framework assessment",
    icon: <SupplyChainHomeIcon />,
    category: ["Module", "Supply"],
    fullCategoryNames: ["Module", "Supply & Resilience"],
    link: ""
  },
  {
    id: 19,
    title: "ChainSight",
    subtitle: "GRC & ESG supply chain",
    icon: <ChainSightIcon />,
    category: ["Module", "Supply"],
    fullCategoryNames: ["Module", "Supply & Resilience"],
    link: ""
  },
  {
    id: 20,
    title: "DocVault",
    subtitle: "Document vault & procedures",
    icon: <DocVaultHomeIcon />,
    category: ["Module", "Supply"],
    fullCategoryNames: ["Module", "Supply & Resilience"],
    link: ""
  }
];

const LaunchPadModules: React.FC<LaunchPadModulesProps> = ({ activeCategory, setActiveCategory }) => {

  return (
    <div>

      <div className="flex items-center justify-between mt-9 mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-1">All Modules</h2>
          <p className="text-base">Filter by category or search to find what you need fast</p>
        </div>


        {/* buttons */}
        <div className="flex ">
          <button
            title="All"
            className={`flex items-center gap-3 px-4 py-2 rounded-xl border-2 transition-all duration-200 hover:shadow-lg cursor-pointer ml-4`}
            style={{
              backgroundColor: activeCategory == null ? '#359A9B' : '#F3F6F6',
              borderColor: activeCategory == null ? '#055091' : '#D1D5DB',
              color: activeCategory == null ? 'white' : '#6B7280'
            }}
            onClick={() => {
              // setCurrentActiveModule(card.title);
              setActiveCategory(null);
            }}
          >
            <div className={`text-sm ${activeCategory == null ? 'text-white' : '#6B7280'}`}>
              All
            </div>
          </button>

          {cards.map((card, index) => {
            return (
              <button
                key={index}
                title={card.title}
                className={`
                  ${card.title == activeCategory ? 'bg-accent' : card.bgColor}
                  ${card.borderColor}
                  // ${card.title == activeCategory ? 'text-white' : card.textColor}
                  flex items-center gap-3 px-4 py-2 rounded-xl border-2 transition-all duration-200 hover:shadow-lg cursor-pointer ml-4`}
                onClick={() => {
                  // setCurrentActiveModule(card.title);
                  setActiveCategory(card.title);
                }}
              >
                <div className={`${card.title == activeCategory ? 'text-white' : card.textColor}`}>
                  {card.icon}
                </div>
                <div className="text-sm">
                  {card.title}
                </div>
              </button>
            )
          })}


        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {
          modulesData.filter(module => {
            return module.fullCategoryNames.includes(activeCategory || "") || activeCategory === null;
          }).map((module, index) => (
            <Link href={module.link} key={index} className="border-2 border-[var(--gray-300)] block min-h-[10rem] shadow-sm rounded-2xl p-4 py-4 relative">

              <div className='absolute right-1.5 top-1.5 h-8 w-8 flex items-center justify-center rounded-full border-2 border-[var(--warning-400)]'>
                <IoMdStar className='text-[var(--warning-400)]' />
                {/* <IoMdStarOutline /> */}
              </div>

              {/* Header with icon and title */}
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`${module.id == 4 ? 'text-[var(--brand-700)]' : ''} w-12 h-12 flex items-center justify-center rounded-xl flex-shrink-0 bg-[var(--brand-50)] p-2`}>
                  {module.icon}
                </div>

                {/* Title section */}
                <div className='w-full'>
                  <div className="flex-1 w-full">
                    <div className="">
                      <h1 className="text-lg w-[85%] font-bold mb-2 leading-tight flex-1">
                        {module.title}
                      </h1>
                      {/* <div className='h-8 w-8 flex items-center justify-center rounded-full border-2 border-[var(--warning-400)]'>
                        <IoMdStar className='text-[var(--warning-400)]' />
                        <IoMdStarOutline />
                      </div> */}

                    </div>
                    <p className="text-base">
                      {module.subtitle}
                    </p>

                  </div>
                  <div className="flex flex-wrap gap-3 mt-2">
                    {module.category.map((cat, catIndex) => (
                      <div key={catIndex} className={`${catIndex == 0 ? 'border-2 border-strong bg-inset' : 'bg-inset'} flex flex-col gap-1 rounded-2xl p-1 px-2`}>
                        <span className="text-sm font-semibold">{cat}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Footer */}
              </div>

            </Link>
          ))
        }
      </div>









    </div>
  )
}

export default LaunchPadModules