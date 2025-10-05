"use client";

import { memo } from "react";
import { BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/card";

interface SummaryItem {
  label: string;
  value: string | number;
}

interface CapSummaryProps {
  summary: {
    all?: number;
    in_progress?: number;
    overdue?: number;
    high_priority?: number;
  };
}

const CapSummary = ({ summary }: CapSummaryProps) => {
  // Calculate On-Time Rate if possible
  const total = summary?.all || 0;
  const overdue = summary?.overdue || 0;
  const onTimeRate =
    total > 0 ? `${Math.round(((total - overdue) / total) * 100)}%` : "N/A";

  const summaryItems: SummaryItem[] = [
    { label: "Total CAPs", value: total },
    { label: "In Progress", value: summary?.in_progress || 0 },
    { label: "Overdue", value: overdue },
    { label: "High Priority", value: summary?.high_priority || 0 },
    { label: "On-Time Rate", value: onTimeRate },
  ];

  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-center font-semibold text-gray-700">
        <BarChart3 className="mr-2 h-5 w-5 text-gray-600" />
        CAP Summary
      </div>

      <div className="grid grid-cols-1 gap-2 text-sm">
        {summaryItems.map((item, i) => (
          <div
            key={i}
            className="p-2 border rounded flex justify-between bg-gray-50"
          >
            <span>{item.label}</span>
            <span className="font-medium">{item.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default memo(CapSummary);
