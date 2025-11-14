'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import useDashboardStore from '@/lib/stores/useDashboardStore';
import { TrendingUp } from "lucide-react";
import { Pie, PieChart } from "recharts";

const chartConfig = {
  tasks: {
    label: "Tasks",
  },
  todo: {
    label: "To Do",
    color: "#298BED",
  },
  inProgress: {
    label: "In Progress",
    color: "#00C0A9",
  },
  inReview: {
    label: "In Review",
    color: "#556262",
  },
  completed: {
    label: "Completed",
    color: "#28A745",
  },
  overdue: {
    label: "Overdue",
    color: "#FF5733",
  },
} satisfies ChartConfig;

export default function TaskStatusBreakdown() {
  const { dashboardData } = useDashboardStore();

  const overview = dashboardData?.overview;

  const chartData = overview ? [
    { status: "todo", tasks: overview.todo.count, fill: "var(--color-todo)" },
    { status: "inProgress", tasks: overview.in_progress.count, fill: "var(--color-inProgress)" },
    { status: "inReview", tasks: overview.in_review.count, fill: "var(--color-inReview)" },
    { status: "completed", tasks: overview.completed.count, fill: "var(--color-completed)" },
    { status: "overdue", tasks: overview.overdue.count, fill: "var(--color-overdue)" },
  ] : [];

  const totalTasks = overview?.total || 0;

  const taskStatuses = overview ? [
    { name: "To Do", count: overview.todo.count, color: "#298BED" },
    { name: "In Progress", count: overview.in_progress.count, color: "#00C0A9" },
    { name: "In Review", count: overview.in_review.count, color: "#556262" },
    { name: "Completed", count: overview.completed.count, color: "#28A745" },
    { name: "Overdue", count: overview.overdue.count, color: "#FF5733" },
  ] : [];

  return (
    <Card className="flex flex-col bg-background border-border-main border">
      <CardHeader className="items-center pb-0">
        <CardTitle>Task Status Breakdown</CardTitle>
        <CardDescription>Current Overview</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="tasks"
              nameKey="status"
              innerRadius={60}
              outerRadius={100}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-4 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          Total Tasks: {totalTasks} <TrendingUp className="h-4 w-4" />
        </div>

        {/* Task Status Legend */}
        {taskStatuses.length > 0 && (
          <div className="w-full">
            <div className="grid grid-cols-2 gap-2 w-full">
              {taskStatuses.map((status) => (
                <div key={status.name} className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: status.color }}
                  />
                  <span className="text-xs text-text-muted">
                    {status.name} <span className="font-medium text-text">({status.count})</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}