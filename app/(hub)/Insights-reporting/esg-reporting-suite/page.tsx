'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter, useSearchParams } from "next/navigation";
import DataCollection from "./_components/new-esg/_components/DataCollection";
import Header from "./_components/new-esg/_components/Header";
import MetricLibrary from "./_components/new-esg/_components/MetricLibrary";

export default function NewReporting() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get('tab') || 'Framework';

  const handleTabChange = (value: string) => {
    router.push(`?tab=${value}`, { scroll: false });
  };

  return (
    <div className="space-y-4">
      <Header />
      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full space-y-4 bg-background border-2 rounded-lg border-border-main p-4">
        <TabsList className="bg-background border-2 rounded-lg border-border-main w-full h-auto p-2 space-x-2 mb-4">
          <TabsTrigger value="Framework" className="py-4 border-border-main data-[state=active]:border-l-6 data-[state=active]:border-t-0 data-[state=active]:border-r-0 data-[state=active]:border-b-0 data-[state=active]:border-primary dark:data-[state=active]:border-primary data-[state=active]:text-primary dark:data-[state=active]:text-primary data-[state=active]:bg-active-tabs dark:data-[state=active]:bg-active-tabs">Framework View</TabsTrigger>
          <TabsTrigger value="Metric" className="py-4 border-border-main data-[state=active]:border-l-6 data-[state=active]:border-t-0 data-[state=active]:border-r-0 data-[state=active]:border-b-0 data-[state=active]:border-primary dark:data-[state=active]:border-primary data-[state=active]:text-primary dark:data-[state=active]:text-primary data-[state=active]:bg-active-tabs dark:data-[state=active]:bg-active-tabs">Metric Library</TabsTrigger>
        </TabsList>
        <TabsContent value="Framework">
          <DataCollection />
        </TabsContent>
        <TabsContent value="Metric"><MetricLibrary /></TabsContent>
      </Tabs>
    </div>
  )
}
