import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { QAIPTabValue } from '@/lib/types/qaip.types';
import Dashboard from './components/Dashboard/Dashboard';
import Setup from './components/Setup/Setup';
import Standards from './components/Standards/Standards';

const tabs: { value: QAIPTabValue; label: string }[] = [
  { value: 'setup', label: 'Setup' },
  { value: 'standards', label: 'Standards' },
  { value: 'dashboard', label: 'Dashboard' },
];

const tabComponents: Record<QAIPTabValue, React.ReactElement> = {
  setup: <Setup />,
  standards: <Standards />,
  dashboard: <Dashboard />,
};

const Page = () => {
  return (
    <div className="px-8 pt-8">
      <h1 className="text-accent text-2xl font-bold">QAIP Management</h1>

      <Tabs defaultValue="setup" className="w-full mt-8">
        <TabsList className="grid grid-cols-1 sm:grid-cols-3 w-full h-full border border-subtle p-1 bg-white dark:bg-[#161616] text-muted">
          {tabs.map((tab, i) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              // className="border-subtle data-[state=active]:border-0 text-[18px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-accent data-[state=active]:text-accent data-[state=active]:shadow-none"
              className={`data-[state=active]:shadow-none data-[state=active]:text-accent cursor-pointer text-[19px] ${i === 0 || i === 1 ? ' sm:border-2 border-b-subtle sm:border-r-accent sm:border-b-0 rounded-none ' : ''}  group`}
            >
              <div className="w-[90%] p-3 rounded-lg transition-all duration-300 group-hover:bg-[#F3F4F6] group-hover:text-accent">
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
