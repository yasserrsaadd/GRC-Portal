'use client';
import { useState } from "react";

import ControlEffectivenessAssessment from "@/components/MitigationStrategies/ControlEffectivenessAssessment";
import MitigationStrategyLibrary from "@/components/MitigationStrategies/MitigationStrategyLibrary";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
export default function MitigationStrategiesPage() {

  const [active, setActive] = useState('management');

  return (
    <div>
      <h1 className="text-2xl mb-2">
        Mitigation Strategies
      </h1>
      <div className="mt-6">
        <Tabs defaultValue="assessment" className="w-full mb-3">
          <TabsList className="grid grid-cols-2 mb-3">
            <TabsTrigger  
              value="assessment"
              className="p-4 hover:bg-primary/10 data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              Control Effectiveness Assessment
            </TabsTrigger>
            <TabsTrigger 
              value="library"
              className="p-4 hover:bg-primary/10 data-[state=active]:bg-primary data-[state=active]:text-white"
            >
              Mitigation Strategy Library
            </TabsTrigger>
          </TabsList>
          <TabsContent value="assessment">
            <ControlEffectivenessAssessment />
          </TabsContent>
          <TabsContent value="library">
            <MitigationStrategyLibrary />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
