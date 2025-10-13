import React from 'react'
import { CgPerformance } from "react-icons/cg";
import { GrDirections } from "react-icons/gr";
import { MdDashboard } from 'react-icons/md';
import { TbCopyCheckFilled } from "react-icons/tb";
import { SupplyChainHomeIcon } from '@/public/assets/launchPadIcons';
import ModulCard from '../ModulCard/ModulCard';

const insightsHubData = [
    {
        id: 1,
        title: "User Dashboards",
        subtitle: "Cross-platform notifications & collaboration feed",
        icon: <MdDashboard className='text-accent' />,
        link: "#",
    },
    {
        id: 2,
        title: "Executive Command Center",
        subtitle: "Enterprise performance oversight",
        icon: <GrDirections />,
        link: "#",
    },
    {
        id: 3,
        title: "Scope3Connect Insights",
        subtitle: "AI-powered insights across suppliers and partners",
        icon: <SupplyChainHomeIcon />,
        link: "#",
    },
    {
        id: 4,
        title: "ESG Performance Optimiser",
        subtitle: "AI recommendations to improve ESG scores and outcomes",
        icon: <CgPerformance />,
        link: "#",
    },
    {
        id: 5,
        title: "Digital Twin",
        subtitle: "Dynamic data & performance insights",
        icon: <TbCopyCheckFilled />,
        link: "#",
    },
];

const InsightsHubView = () => {
    return (
        <>
            <div className="mb-6">
                <h2 className="text-2xl font-bold mb-1">Insights Hub</h2>
                <p className="text-base">Dashboards, reporting &amp; intelligence</p>
            </div>
            {/* First 3 in grid of 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                {insightsHubData.slice(0, 3).map((module, index) => (
                    <ModulCard
                        module={module}
                        key={index}
                    />
                ))}
            </div>
            {/* The rest in grid of 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {insightsHubData.slice(3).map((module, index) => (
                    <ModulCard
                        module={module}
                        key={index + 3}
                    />
                ))}
            </div>
        </>
    )
}

export default InsightsHubView