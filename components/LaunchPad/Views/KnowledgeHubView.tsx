import { StakeholderEngagementHomeIcon } from '@/public/assets/launchPadIcons';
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
    icon: (
      <div className="relative text-2xl">
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="academyIconGradient" x1="2.49455" y1="23.0767" x2="13.9223" y2="22.2259" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2C5A8C" />
              <stop offset="0.46" stopColor="#1C889C" />
              <stop offset="1" stopColor="#13B1A8" />
            </linearGradient>
          </defs>
        </svg>
        <HiMiniAcademicCap style={{ fill: 'url(#academyIconGradient)' }} />
      </div>
    ),
    link: "#",
  },
  {
    id: 3,
    title: "Resources",
    subtitle: "Guides & research",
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
        <IoFileTrayFull style={{ fill: 'url(#academyIconGradient1)' }} />
      </div>
    ,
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