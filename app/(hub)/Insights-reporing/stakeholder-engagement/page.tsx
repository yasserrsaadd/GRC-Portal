import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Dashboard from "./_components/Dashboard/Dashboard"
import Interactions from "./_components/Interactions/Interactions"
import Incidents from "./_components/Incidents/Incidents"
import { Suspense } from "react"
import Feedback from "./_components/Feedback/Feedback"
import Questionnaire from "./_components/Questionnaire/Questionnaire"
import Analytics from "./_components/Analytics/Analytics"

const Page = () => {
  return (
    <div className="flex flex-col gap-5 px-2 py-4 w-full">
      <h1 className="font-bold text-2xl text-accent">Stakeholder Engagement</h1>
      <div className="w-full">
        <Tabs defaultValue="dashboard" className="w-full mt-2">
          <TabsList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 w-full h-full gap-2 border border-subtle p-2 bg-white dark:bg-[#161616] text-muted">
            <TabsTrigger value="dashboard" className="border-subtle data-[state=active]:border-0 text-[15px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-accent data-[state=active]:text-accent">Dashboard</TabsTrigger>
            <TabsTrigger value="interactions" className="border-subtle data-[state=active]:border-0 text-[15px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-accent data-[state=active]:text-accent">Stakeholder Interactions</TabsTrigger>
            <TabsTrigger value="incidents" className="border-subtle data-[state=active]:border-0 text-[15px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-accent data-[state=active]:text-accent">Incidents Management</TabsTrigger>
            <TabsTrigger value="feedback" className="border-subtle data-[state=active]:border-0 text-[15px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-accent data-[state=active]:text-accent">Feedback Management</TabsTrigger>
            <TabsTrigger value="questionnaire" className="border-subtle data-[state=active]:border-0 text-[15px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-accent data-[state=active]:text-accent">Questionnaire</TabsTrigger>
            <TabsTrigger value="analytics" className="border-subtle data-[state=active]:border-0 text-[15px] p-3 cursor-pointer hover:bg-[#F8F9FA] dark:hover:bg-[#253133] data-[state=active]:bg-[#E6F2F4] data-[state=active]:dark:bg-[#253133] data-[state=active]:border-l-4 data-[state=active]:border-l-accent data-[state=active]:text-accent">Ineractions Analytics</TabsTrigger>
          </TabsList>
          <TabsContent value="dashboard" className="mt-5">
            <Suspense fallback={
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-accent"></div>
              </div>
            }>
              <Dashboard />
            </Suspense>
          </TabsContent>
          <TabsContent value="interactions" className="mt-5">
            <Interactions />
          </TabsContent>
          <TabsContent value="incidents" className="mt-5">
            <Incidents />
          </TabsContent>
          <TabsContent value="feedback" className="mt-5">
            <Suspense fallback={
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-accent"></div>
              </div>
            }>
              <Feedback />
            </Suspense>
          </TabsContent>
          <TabsContent value="questionnaire" className="mt-5">
            <Questionnaire />
          </TabsContent>
          <TabsContent value="analytics" className="mt-5">
            <Analytics />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default Page
