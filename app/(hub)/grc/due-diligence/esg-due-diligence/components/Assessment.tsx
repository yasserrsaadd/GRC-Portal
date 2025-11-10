'use client';
import { Button } from '@/components/common';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { AssessTabValue, ESGDueDiligenceData } from '@/lib/types/ddiligence.types';
import { Download } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import Environment from './Environment';
import Governance from './Governance';
import Social from './Social';

const API_URL = process.env.NEXT_PUBLIC_S1_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

const tabs: { value: AssessTabValue; label: string }[] = [
  { value: 'environment', label: 'Environment' },
  { value: 'social', label: 'Social' },
  { value: 'governance', label: 'Governance' },
];

function Assessment() {
  const [dueData, setDueData] = useState<ESGDueDiligenceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<AssessTabValue>('environment');

  const fetchDueData = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_URL}/get_assessment_data`, {
        headers: {
          Authorization: `Bearer ${AUTH_TOKEN}`,
          assessmentName: 'ESG Due Diligence',
        },
      });
      const data = await response.json();
      setDueData(data);
    } catch (error) {
      console.error('Error fetching assessment data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDueData();
  }, [fetchDueData]);

  const handleDataUpdate = () => {
    fetchDueData();
  };

  // Get category data for each tab
  const environmentData =
    dueData?.['ESG Due Diligence']?.find((cat) => cat.categoryName === 'Environment') || null;

  const socialData =
    dueData?.['ESG Due Diligence']?.find((cat) => cat.categoryName === 'Social') || null;

  const governanceData =
    dueData?.['ESG Due Diligence']?.find(
      (cat) => cat.categoryName === 'Business_Integrity_and_Corporate_Governance',
    ) || null;

  if (!dueData) return <div>Error fetching data</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center gap-2 bg-white dark:bg-[#161616] border border-subtle rounded-md p-4">
        <div>
          <h2 className="font-bold text-xl">ESG Due Diligence</h2>
          {dueData && (
            <p className="text-sm text-muted-foreground mt-1">
              Overall Progress: {dueData.percentage?.toFixed(2)}%
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <Button variant="PRIMARY" className="px-7">
            Assess
          </Button>
          <Button variant="OUTLINED" className="flex items-center gap-2">
            <Download size={16} /> Export
          </Button>
        </div>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as AssessTabValue)}
        className="w-full"
      >
        <TabsList className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 w-full h-full gap-5 border border-subtle p-4 bg-white dark:bg-[#161616] text-muted">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="text-accent border-subtle data-[state=active]:border-0 text-[17px] p-4 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-accent data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-accent data-[state=active]:text-white data-[state=active]:shadow-none"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="environment" className="mt-4">
          <Environment data={environmentData} isLoading={isLoading} onUpdate={handleDataUpdate} />
        </TabsContent>

        <TabsContent value="social" className="mt-4">
          <Social data={socialData} isLoading={isLoading} onUpdate={handleDataUpdate} />
        </TabsContent>

        <TabsContent value="governance" className="mt-4">
          <Governance data={governanceData} isLoading={isLoading} onUpdate={handleDataUpdate} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default Assessment;
