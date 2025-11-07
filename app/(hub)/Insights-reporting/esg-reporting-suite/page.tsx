import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DataCollection from "./_components/new-esg/_components/DataCollection";
import Header from "./_components/new-esg/_components/Header";

export default function NewReporting() {

  return (
    <div className="space-y-4">
      <Header />
      <Tabs defaultValue="account" className="w-full space-y-4 bg-background border-2 rounded-lg border-border-main p-4">
        <TabsList className="bg-background border-2 rounded-lg border-border-main w-full h-auto p-2 space-x-2 mb-4">
          <TabsTrigger value="account" className="border-border-muted data-[state=active]:border-l-6 data-[state=active]:border-t-0 data-[state=active]:border-r-0 data-[state=active]:border-b-0 data-[state=active]:border-[#07838F] data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] dark:data-[state=active]:bg-[#07838F]/10">Framework View</TabsTrigger>
          <TabsTrigger value="password" className="border-border-muted data-[state=active]:border-l-6 data-[state=active]:border-t-0 data-[state=active]:border-r-0 data-[state=active]:border-b-0 data-[state=active]:border-[#07838F] data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] dark:data-[state=active]:bg-[#07838F]/10">Metric Library</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <DataCollection percentComplete={80} />
        </TabsContent>
        <TabsContent value="password">Manage your metrics here.</TabsContent>
      </Tabs>
    </div>
  )
}
