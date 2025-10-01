import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import SurveyLink from "./SurveyLink";
import SendInvitations from "./SendInvitations";
import { DistributeTabValue } from "@/lib/types/questionnaire.types";
import React from "react";


const tabs: { value: DistributeTabValue; label: string }[] = [
  { value: "surveyLink", label: "Survey Link" },
  { value: "sendInvitations", label: "Email Invitations" },
]

const tabComponents: Record<DistributeTabValue, React.ReactElement> = {
  surveyLink: <SurveyLink />,
  sendInvitations: <SendInvitations />
}

function SurveyDistribute() {
  return (
    <div className="p-5 bg-white dark:bg-[#161616] rounded-md border border-subtle">
      <div>
        <h2 className="font-bold text-2xl">Distribute Survey</h2>
        <p className="text-secondery mt-4">Share your survey with your target audience using any of the methods below.</p>
      </div>

      <Tabs defaultValue="surveyLink" className="mt-8 flex">
        <TabsList className="flex justify-start w-full h-full border-b border-subtle p-0 rounded-none">
          <div className="flex items-center">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className="font-normal px-4 py-2 cursor-pointer text-[16px] data-[state=active]:border-b data-[state=active]:border-b-accent rounded-none hover:bg-[#F8F9FA] dark:data-[state=active]:bg-accent ">
                {tab.label}
              </TabsTrigger>
            ))}
          </div>

        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-5">
            {tabComponents[tab.value]}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

export default SurveyDistribute