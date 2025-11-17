// 'use client';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import type { QAIPTabValue } from '@/lib/types/qaip.types';
// import { useState } from 'react';
// import Dashboard from './_components/Dashboard/Dashboard';
// import Setup from './_components/Setup/Setup';
// import Standards from './_components/Standards/Standards';

// const tabs: { value: QAIPTabValue; label: string }[] = [
//   { value: 'setup', label: 'Setup' },
//   { value: 'standards', label: 'Standards' },
//   { value: 'dashboard', label: 'Conformance Intelligence' },
// ];

// type StandardsTabType = 'mapping' | 'gias' | 'uk-code';

// const Page = () => {
//   const [activeTab, setActiveTab] = useState<QAIPTabValue>('setup');
//   const [activeStandardsTab, setActiveStandardsTab] = useState<StandardsTabType>('gias');

//   const handleImportComplete = () => {
//     // Switch to standards tab with mapping tab active after import completes
//     setActiveStandardsTab('mapping');
//     setActiveTab('standards');
//   };

//   const handleNewAssessment = (assessmentType: 'gias' | 'uk-code') => {
//     // Switch to standards tab with the specific assessment tab active
//     setActiveStandardsTab(assessmentType);
//     setActiveTab('standards');
//   };

//   const tabComponents: Record<QAIPTabValue, React.ReactElement> = {
//     setup: <Setup onImportComplete={handleImportComplete} onNewAssessment={handleNewAssessment} />,
//     standards: <Standards activeTab={activeStandardsTab} onTabChange={setActiveStandardsTab} />,
//     dashboard: <Dashboard />,
//   };

//   return (
//     <div className="px-4 pt-4 lg:px-4 lg:pt-8 ">
//       <h1 className="text-primary text-2xl font-bold">QAIP Management</h1>

//       <Tabs
//         value={activeTab}
//         onValueChange={(value) => setActiveTab(value as QAIPTabValue)}
//         className="w-full mt-8"
//       >
//         <TabsList className="bg-bg-light dark:bg-[#1F1F1F] p-3 grid grid-cols-1 md:grid-cols-3 w-full h-full border border-border text-text-muted gap-1 rounded-md">
//           {tabs.map((tab, i) => (
//             <TabsTrigger
//               key={tab.value}
//               value={tab.value}
//               className={`p-1 data-[state=active]:dark:text-primary data-[state=active]:dark:bg-primary/10 data-[state=active]:shadow-none data-[state=active]:text-primary cursor-pointer text-[17px]   group`}
//             >
//               <div className="w-[90%] p-2 rounded-lg transition-all duration-300 group-hover:text-primary">
//                 {tab.label}
//               </div>
//             </TabsTrigger>
//           ))}
//         </TabsList>
//         {tabs.map((tab) => (
//           <TabsContent key={tab.value} value={tab.value} className="mt-4">
//             {tabComponents[tab.value]}
//           </TabsContent>
//         ))}
//       </Tabs>
//     </div>
//   );
// };

// export default Page;

'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { QAIPTabValue } from '@/lib/types/qaip.types';
import { useState } from 'react';
import Dashboard from './_components/Dashboard/Dashboard';
import Setup from './_components/Setup/Setup';
import Standards from './_components/Standards/Standards';

const tabs: { value: QAIPTabValue; label: string }[] = [
  { value: 'setup', label: 'Setup' },
  { value: 'standards', label: 'Standards' },
  { value: 'dashboard', label: 'Conformance Intelligence' },
];

type StandardsTabType = 'mapping' | 'gias' | 'uk-code';

const Page = () => {
  const [activeTab, setActiveTab] = useState<QAIPTabValue>('setup');
  const [activeStandardsTab, setActiveStandardsTab] = useState<StandardsTabType>('gias');

  const handleImportComplete = () => {
    // Switch to standards tab with mapping tab active after import completes
    setActiveStandardsTab('mapping');
    setActiveTab('standards');
  };

  const handleNewAssessment = (assessmentType: 'gias' | 'uk-code') => {
    // Switch to standards tab with the specific assessment tab active
    setActiveStandardsTab(assessmentType);
    setActiveTab('standards');
  };

  const tabComponents: Record<QAIPTabValue, React.ReactElement> = {
    setup: <Setup onImportComplete={handleImportComplete} onNewAssessment={handleNewAssessment} />,
    standards: <Standards activeTab={activeStandardsTab} onTabChange={setActiveStandardsTab} />,
    dashboard: <Dashboard />,
  };

  return (
    <div className="px-4 pt-4 lg:px-4 lg:pt-8 ">
      <h1 className="text-primary text-2xl font-bold">QAIP Management</h1>

      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as QAIPTabValue)}
        className="w-full mt-8"
      >
        <TabsList className="bg-bg-light dark:bg-[#1F1F1F] p-3 grid grid-cols-1 md:grid-cols-3 w-full h-full border border-border text-text-muted rounded-md gap-2">
          {tabs.map((tab, i) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className={`p-1 data-[state=active]:dark:text-primary data-[state=active]:bg-primary/10 data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:text-primary cursor-pointer text-[17px] group border-border
              }`}
            >
              <div className="w-[90%] p-2 rounded-lg transition-all duration-300 group-hover:text-primary">
                {tab.label}
              </div>
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-4">
            {tabComponents[tab.value]}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default Page;
