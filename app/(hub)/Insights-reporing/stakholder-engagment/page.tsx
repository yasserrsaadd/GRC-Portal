import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Dashboard from "./_components/Dashboard/Dashboard"

const Page = () => {
  return (
    <div className="flex flex-col gap-5 px-2 py-6 w-full">
      <h1 className="font-bold text-2xl text-[#359A9B]">Stakeholder Engagement</h1>
      <div className="w-full">
        <Tabs defaultValue="dashboard" className="w-full mt-4">
          <TabsList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 w-full h-full gap-2 border-2 p-2">
            <TabsTrigger value="dashboard" className="text-[15px] p-3">Dashboard</TabsTrigger>
            <TabsTrigger value="interactions" className="text-[15px] p-3">Stakeholder Interactions</TabsTrigger>
            <TabsTrigger value="incidents" className="text-[15px] p-3">Incidents Management</TabsTrigger>
            <TabsTrigger value="feedback" className="text-[15px] p-3">Feedback Management</TabsTrigger>
            <TabsTrigger value="questionnaire" className="text-[15px] p-3">Questionnaire</TabsTrigger>
            <TabsTrigger value="analytics" className="text-[15px] p-3">Ineractions Analytics</TabsTrigger>
          </TabsList>
          <TabsContent value="dashboard">
            <Dashboard />
          </TabsContent>
          <TabsContent value="interactions">
            Interactions
          </TabsContent>
          <TabsContent value="incidents">
            Incidents
          </TabsContent>
          <TabsContent value="feedback">
            feedback
          </TabsContent>
          <TabsContent value="questionnaire">
            question
          </TabsContent>
          <TabsContent value="analytics">
            analysis
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default Page
