import { StakeholderEngagementHomeIcon } from '@/public/assets/launchPadIcons';
import React from 'react'

import { HiMiniAcademicCap } from "react-icons/hi2";
import { IoFileTrayFull } from 'react-icons/io5';
import ModulCard from '../ModulCard/ModulCard';

const knowledgeHubData = [
  {
    id: 1,
    title: "Peers Community",
    subtitle: "Connect with practitioners",
    icon: <StakeholderEngagementHomeIcon />,
    link: "#",
  },
  {
    id: 2,
    title: "Academy",
    subtitle: "Courses & certifications",
    icon: <HiMiniAcademicCap className="text-accent text-2xl" />,
    link: "#",
  },
  {
    id: 3,
    title: "Resources",
    subtitle: "Guides & research",
    icon: <IoFileTrayFull />,
    link: "#",
  },
];

const KnowledgeHubView = () => {
  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-1">Knowledge Hub</h2>
        <p className="text-base">Guidance, learning &amp; resources</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {knowledgeHubData.map((item) => (
          <ModulCard 
          module={item}
            key={item.id}
          />
        ))}
      </div>
    </>
  );
};

export default KnowledgeHubView