"use client";

import {
  ESGClipboardIcon,
  ESGDangerIcon,
  ESGReportingNoteSolidIcon,
  ESGShieldIcon,
  ESGStatusUpIcon,
  ESGTaskIcon,
} from "@/public/assets/icons";
import SwitcherCard from "./_components/SwitcherCard";

const integratedRiskSystems = [
  {
    id: "universe-and-governance",
    title: "Universe and Governance",
    description: "Manage your risk universe and governance framework",
    icon: ESGDangerIcon({ active: true }),
    path: "/grc/integrated-risk/universe-and-governance"
  },
  {
    id: "iro-assessment",
    title: "IRO Identification & Assessment",
    description: "Conduct Impact, Risk, and Opportunity assessments",
    icon: ESGTaskIcon({ active: true }),
    path: "/grc/integrated-risk/iro-assessment"
  },
  {
    id: "mitigation-strategies",
    title: "Mitigation Strategies",
    description: "Develop and implement risk mitigation strategies",
    icon: ESGShieldIcon({ active: true }),
    path: "/grc/integrated-risk/mitigation-strategies"
  },
  {
    id: "analytics",
    title: "Analytics",
    description: "Analyze and visualize risk data and trends",
    icon: ESGStatusUpIcon({ active: true }),
    path: "/grc/integrated-risk/analytics"
  },
  {
    id: "audit",
    title: "Audit Management",
    description: "Plan and execute audit processes",
    icon: ESGClipboardIcon({ active: true }),
    path: "/grc/integrated-risk/audit"
  },
  {
    id: "reporting",
    title: "Reporting",
    description: "Generate comprehensive risk reports",
    icon: ESGReportingNoteSolidIcon({ active: true }),
    path: "/grc/integrated-risk/reporting"
  }
];

export default function page() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Integrated Risk Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Comprehensive risk management and governance solutions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {integratedRiskSystems.map((system) => (
          <SwitcherCard
            key={system.id}
            title={system.title}
            path={system.path}
            icon={
              <div className="text-2xl">
                {system.icon}
              </div>
            }
          />
        ))}
      </div>
    </div>
  );
}
