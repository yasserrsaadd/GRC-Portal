'use client';

import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Initiative } from '@/lib/types';
import {
  ActivityComponent,
  DocumentsComponent,
  MilestonesComponent,
  OverviewComponent,
  TasksProgressComponent,
  TeamsBudgetComponent
} from "../components/InitiativeDetailsTabs";
import { useStrategyContext } from '../context';

interface TabConfig {
  value: string;
  title: string;
  component: React.ReactNode;
}

export default function InitiativeDetailsPage() {
  const searchParams = useSearchParams();
  const initiativeId = searchParams.get('id');
  const { strategyData } = useStrategyContext();
  const [currentInitiative, setCurrentInitiative] = useState<Initiative | undefined>();

  const activeTabClass = `
    data-[state=active]:bg-active-tabs
    data-[state=active]:text-primary
    dark:data-[state=active]:text-primary
    dark:data-[state=active]:bg-active-tabs
    data-[state=active]:border
    data-[state=active]:border-l-6
    data-[state=active]:border-t-0
    data-[state=active]:border-r-0
    data-[state=active]:border-b-0
    data-[state=active]:border-primary
    dark:data-[state=active]:border-primary
  `;

  useEffect(() => {
    if (initiativeId) {
      const found = strategyData.find((item) =>
        String(item?.id) === initiativeId || item?.name === decodeURIComponent(initiativeId)
      );
      setCurrentInitiative(found);
    }
  }, [initiativeId, strategyData]);

  const tabs: TabConfig[] = [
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

  const getStatusBadgeClasses = (status?: string) => {
    if (status === "On Track") {
      return "bg-green-100 text-green-800 hover:bg-green-100";
    }
    if (status === "At Risk") {
      return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
    }
    return "bg-red-100 text-red-800 hover:bg-red-100";
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 p-4 overflow-hidden">
      {/* Initiative Header Card */}
      <div className="flex items-center gap-4">
        <Card className="flex-1 border-border-main rounded-lg shadow-none bg-background py-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <CardTitle className="text-2xl font-bold">
                  {currentInitiative?.name || 'Loading...'}
                </CardTitle>
                <CardDescription className="text-base">
                  {currentInitiative?.objective}
                </CardDescription>
              </div>
              <Badge
                variant={
                  currentInitiative?.status === "On Track" ? "default" :
                    currentInitiative?.status === "At Risk" ? "secondary" :
                      "destructive"
                }
                className={`text-sm px-3 py-1 ${getStatusBadgeClasses(currentInitiative?.status)}`}
              >
                {currentInitiative?.status || 'Unknown'}
              </Badge>
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="flex-1 overflow-hidden flex flex-col">
        <TabsList className="grid w-full grid-cols-6 bg-background h-16 border border-border-main p-2 gap-2">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className={activeTabClass}>
              {tab.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent
            key={tab.value}
            value={tab.value}
            className="flex-1 overflow-auto bg-background rounded-lg border border-border-main"
          >
            {tab.component}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
