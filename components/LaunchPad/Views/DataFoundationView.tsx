import { TbCopyCheckFilled } from 'react-icons/tb';
import { ConnectorsHomeIcon } from '@/public/assets/launchPadIcons';
import ModulCard from '../ModulCard/ModulCard';

const dataFoundationModules = [
  {
    id: 1,
    title: "Data Collection",
    subtitle: "Automated connectors",
    icon: <ConnectorsHomeIcon />,
    link: "/data-collection",
  },
  {
    id: 2,
    title: "Data Validation",
    subtitle: "Quality engine",
    icon: <TbCopyCheckFilled />,
    link: "/data-foundation/data-validation/general-data-quality",
  },
];

const DataFoundationView = () => {
  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-1">Data Foundation</h2>
        <p className="text-base">Pipelines, validation &amp; lineage</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dataFoundationModules.map((module, idx) => (
          <ModulCard module={module} key={idx}/>
        ))}
      </div>
    </>
  );
};

export default DataFoundationView