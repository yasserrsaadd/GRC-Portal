import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MaterialityAssessmentPage = () => {
  return (
    <div>
      <Tabs defaultValue="readiness" >
        <TabsList className="w-full flex items-center border h-auto py-2 bg-gray-100">
          <TabsTrigger
            value="readiness"
            className="border-l-4 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
          >
            Readiness
          </TabsTrigger>
          <TabsTrigger
            value="assessment"
            className="border-l-4 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
          >
            Assessment
          </TabsTrigger>
          <TabsTrigger
            value="reporting"
            className="border-l-4 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
          >
            Reporting
          </TabsTrigger>
        </TabsList>
        <TabsContent value="readiness">
          <p>This is the readiness content.</p>
        </TabsContent>
        <TabsContent value="assessment">
          <p>This is the assessment content.</p>
        </TabsContent>
        <TabsContent value="reporting">
          <p>This is the reporting content.</p>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MaterialityAssessmentPage;