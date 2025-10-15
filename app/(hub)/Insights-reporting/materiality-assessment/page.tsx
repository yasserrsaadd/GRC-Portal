import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DoubleMaterialityProvider from "@/context/DoubleMaterialityContext";
import DoubleMaterialityReadiness from "./_components/doubleMateriality/Partials/DoubleMaterialityReadiness/DoubleMaterialityReadiness";
import DoubleMaterialityReporting from "./_components/doubleMateriality/Partials/DoubleMaterialityReporting/DoubleMaterialityReporting";
import DoubleMaterialityAssessment from "./_components/doubleMateriality/Partials/DoubleMaterialityAssessment/DoubleMaterialityAssessment";

const MaterialityAssessmentPage = () => {
  return (
    <DoubleMaterialityProvider>
      <div>
        <Tabs defaultValue="readiness" >
          <TabsList className="w-full flex items-center border-2 border-[#E8E7EA] h-auto p-2 gap-2">
            <TabsTrigger
              value="readiness"
              className="text-xl text-[#5a5a5a] dark:text-[#d3d3d3] dark:bg-[#474747] border-l-6 border-t-0 border-r-0 border-b-0 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
            >
              Readiness
            </TabsTrigger>
            <TabsTrigger
              value="assessment"
              className="text-xl text-[#5a5a5a] dark:text-[#d3d3d3] dark:bg-[#474747] border-l-6 border-t-0 border-r-0 border-b-0 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
            >
              Assessment
            </TabsTrigger>
            <TabsTrigger
              value="reporting"
              className="text-xl text-[#5a5a5a] dark:text-[#d3d3d3] dark:bg-[#474747] border-l-6 border-t-0 border-r-0 border-b-0 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
            >
              Reporting
            </TabsTrigger>
          </TabsList>
          <TabsContent value="readiness">
            <DoubleMaterialityReadiness />
          </TabsContent>
          <TabsContent value="assessment">
            <DoubleMaterialityAssessment />
          </TabsContent>
          <TabsContent value="reporting">
            <DoubleMaterialityReporting />
          </TabsContent>
        </Tabs>
      </div>
    </DoubleMaterialityProvider>
  );
};

export default MaterialityAssessmentPage;