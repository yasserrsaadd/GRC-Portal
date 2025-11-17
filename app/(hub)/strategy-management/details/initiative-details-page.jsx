'use client';

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ActivityComponent, DocumentsComponent, MilestonesComponent, OverviewComponent, TasksProgressComponent, TeamsBudgetComponent } from "../components/InitiativeDetailsTabs";
import { useStratigyContext } from '../context';

export default function InitiativeDetailsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initiativeId = searchParams.get('id');
  const { StratigyData } = useStratigyContext();
  const [currentStratigy, setCurrentStratigy] = useState();

  useEffect(() => {
    if (initiativeId) {
      const found = StratigyData.find((item) =>
        String(item?.id) === initiativeId || item?.name === decodeURIComponent(initiativeId)
      );
      setCurrentStratigy(found);
    }
  }, [initiativeId, StratigyData]);

  const tabs = [
    {
      value: "overview",
      title: "Overview",
      component: <OverviewComponent />,
    },
    {
      value: "tasks-progress",
      title: "Tasks & Progress",
      component: <TasksProgressComponent />,
    },
    {
      value: "milestones",
      title: "Milestones",
      component: <MilestonesComponent />,
    },
    {
      value: "teams-budget",
      title: "Teams & Budget",
      component: <TeamsBudgetComponent />,
    },
    {
      value: "documents",
      title: "Documents",
      component: <DocumentsComponent />,
    },
    {
      value: "activity",
      title: "Activity",
      component: <ActivityComponent />,
    }
  ];

  return (
    <div className="w-full h-full flex flex-col gap-4 p-4 overflow-hidden">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        <Button
          onClick={() => router.push('/hub/strategy-management')}
          variant="outline"
          size="icon"
          className="flex-shrink-0 aspect-square border-2 border-border bg-white hover:bg-accent active:scale-95 transition-all"
        >
          <ArrowLeft className="h-5 w-5 text-primary" />
        </Button>

        <Card className="flex-1">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <CardTitle className="text-2xl font-bold">
                  {currentStratigy?.name || 'Loading...'}
                </CardTitle>
                <CardDescription className="text-base">
                  {currentStratigy?.objective}
                </CardDescription>
              </div>
              <Badge
                variant={
                  currentStratigy?.status === "On Track" ? "default" :
                    currentStratigy?.status === "At Risk" ? "secondary" :
                      "destructive"
                }
                className={`text-sm px-3 py-1 ${currentStratigy?.status === "On Track" ? "bg-green-100 text-green-800 hover:bg-green-100" :
                    currentStratigy?.status === "At Risk" ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-100" :
                      "bg-red-100 text-red-800 hover:bg-red-100"
                  }`}
              >
                {currentStratigy?.status || 'Unknown'}
              </Badge>
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="flex-1 overflow-hidden flex flex-col">
        <TabsList className="grid w-full grid-cols-6 mb-4">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent
            key={tab.value}
            value={tab.value}
            className="flex-1 overflow-auto"
          >
            {tab.component}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
