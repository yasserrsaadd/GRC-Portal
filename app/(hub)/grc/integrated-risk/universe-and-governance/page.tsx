
"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AssessmentMatrix from '../universe-and-governance/_components/AssessmentMatrix/AssessmentMatrix';
import PurposeCharter from '../universe-and-governance/_components/PurposeCharter/PurposeCharter';
import RiskTaxonomy from './_components/RiskTaxonomy/RiskTaxonomy';
import RolesResponsibilities from './_components/RolesResponsibilities/RolesResponsibilities';
import AuditUniverse from './audit-universe/AuditUniverse';


const Page = () => {
  return (
    <div className="min-h-screen">
      <div className="max-w-9xl mx-auto">
        <div className="overflow-hidden">
          <Tabs defaultValue="taxonomy">
            <TabsList className="w-full flex items-center border-2 border-active-overlay h-auto p-2 gap-2">
              <TabsTrigger
                value="taxonomy"
                className="text-xl text-[#5a5a5a] dark:text-[#d3d3d3] dark:bg-[#474747] border-l-6 border-t-0 border-r-0 border-b-0 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
              >
                Risk Taxonomy
              </TabsTrigger>
              <TabsTrigger
                value="audit-universe"
                className="text-xl text-[#5a5a5a] dark:text-[#d3d3d3] dark:bg-[#474747] border-l-6 border-t-0 border-r-0 border-b-0 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
              >
                Audit Universe
              </TabsTrigger>
              <TabsTrigger
                value="assessment"
                className="text-xl text-[#5a5a5a] dark:text-[#d3d3d3] dark:bg-[#474747] border-l-6 border-t-0 border-r-0 border-b-0 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
              >
                Assessment Matrix
              </TabsTrigger>
              <TabsTrigger
                value="roles"
                className="text-xl text-[#5a5a5a] dark:text-[#d3d3d3] dark:bg-[#474747] border-l-6 border-t-0 border-r-0 border-b-0 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
              >
                Roles & Responsibilities
              </TabsTrigger>
              <TabsTrigger
                value="purpose"
                className="text-xl text-[#5a5a5a] dark:text-[#d3d3d3] dark:bg-[#474747] border-l-6 border-t-0 border-r-0 border-b-0 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
              >
                Purpose & Charter
              </TabsTrigger>
            </TabsList>
            <TabsContent value="taxonomy">
              <div className="p-6">
                <RiskTaxonomy />
              </div>
            </TabsContent>
            <TabsContent value="audit-universe">
              <div className="mt-4">
                <AuditUniverse />
              </div>
            </TabsContent>
            <TabsContent value="assessment">
              <div className="p-6">
                <AssessmentMatrix />
              </div>
            </TabsContent>
            <TabsContent value="roles">
              <div className="p-6">
                <RolesResponsibilities />
              </div>
            </TabsContent>
            <TabsContent value="purpose">
              <div className="p-6">
                <PurposeCharter />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Page;


