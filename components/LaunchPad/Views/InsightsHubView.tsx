import { SupplyChainHomeIcon } from '@/public/assets/launchPadIcons';
import { CgPerformance } from "react-icons/cg";
import { GrDirections } from "react-icons/gr";
import { MdDashboard } from 'react-icons/md';
import { TbCopyCheckFilled } from "react-icons/tb";
import ModulCard from '../ModulCard/ModulCard';

const insightsHubData = [
  {
    id: 1,
    title: "User Dashboards",
    subtitle: "Cross-platform notifications & collaboration feed",
    icon:
      <div className="relative text-2xl">
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="academyIconGradient1" x1="2" y1="23" x2="13." y2="14" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2C5A8C" />
              <stop offset="0" stopColor="#1C889C" />
              <stop offset="1" stopColor="#13B1A8" />
            </linearGradient>
          </defs>
        </svg>
        <MdDashboard className='text-accent' style={{ fill: 'url(#academyIconGradient1)' }} />
      </div>
    ,
    link: "/dashboard",
  },
  {
    id: 2,
    title: "Executive Command Center",
    subtitle: "Enterprise performance oversight",
    icon: <GrDirections />,
    link: "/intelligence-hub",
  },
  {
    id: 3,
    title: "Scope3Connect Insights",
    subtitle: "AI-powered insights across suppliers and partners",
    icon: <SupplyChainHomeIcon />,
    link: "/intelligence-hub",
  },
  {
    id: 4,
    title: "Digital Twin",
    subtitle: "Dynamic data & performance insights",
    icon: <TbCopyCheckFilled />,
    link: "/intelligence-hub",
  },
];

const InsightsHubView = () => {
  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-1">Insights Hub</h2>
        <p className="text-base">Dashboards, reporting &amp; intelligence</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {insightsHubData.map((module, index) => (
          <ModulCard
            module={module}
            key={index}
          />
        ))}
      </div>
    </>
  )
}

export default InsightsHubView