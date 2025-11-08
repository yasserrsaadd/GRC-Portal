import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BsDatabase } from "react-icons/bs";
import { AiFillSetting, AiOutlineClockCircle } from "react-icons/ai";
import { GrDocumentDownload } from "react-icons/gr";
import History from "./History";
import Export from "./Export";
import ConfigureReport from "./ConfigureReport";
import DataStatus from "./DataStatus";


export default function TabsView({ framework }: { framework: string }) {
  return (
    <Tabs defaultValue="Data" className="w-full">
      <div className="border border-border-main p-2 px-4 rounded-md mb-4">
        <TabsList className="bg-background border-b border-border-main w-full h-auto p-0 flex justify-start rounded-none">
          <TabsTrigger
            value="Data"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 data-[state=active]:border-t-0 data-[state=active]:border-l-0 data-[state=active]:border-r-0 border-transparent px-4 py-3 text-gray-600 font-medium"
          >
            <BsDatabase className="inline-block mr-2" />
            Data Status
          </TabsTrigger>
          <TabsTrigger
            value="Configure Report"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 data-[state=active]:border-t-0 data-[state=active]:border-l-0 data-[state=active]:border-r-0 border-transparent px-4 py-3 text-gray-600 font-medium"
          >
            <AiFillSetting className="inline-block mr-2" />
            Configure Report
          </TabsTrigger>
          <TabsTrigger
            value="Export"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 data-[state=active]:border-t-0 data-[state=active]:border-l-0 data-[state=active]:border-r-0 border-transparent px-4 py-3 text-gray-600 font-medium"
          >
            <GrDocumentDownload className="inline-block mr-2" />
            Export
          </TabsTrigger>
          <TabsTrigger
            value="History"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 data-[state=active]:border-t-0 data-[state=active]:border-l-0 data-[state=active]:border-r-0 border-transparent px-4 py-3 text-gray-600 font-medium"
          >
            <AiOutlineClockCircle className="inline-block mr-2" />
            History
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="Data"><DataStatus framework={framework} /></TabsContent>
      <TabsContent value="Configure Report"><ConfigureReport /></TabsContent>
      <TabsContent value="Export"><Export /></TabsContent>
      <TabsContent value="History"><History /></TabsContent>
    </Tabs>
  )
}
