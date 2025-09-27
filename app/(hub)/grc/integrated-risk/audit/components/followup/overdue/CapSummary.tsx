"use client";

import { JSX, memo } from "react";
import { BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/card";

interface SummaryItem {
  label: string;
  value: string | number;
}

const summary: SummaryItem[] = [
  { label: "Total CAPs", value: 4 },
  { label: "In Progress", value: 1 },
  { label: "Overdue", value: 1 },
  { label: "High Priority", value: 2 },
  { label: "On-Time Rate", value: "75%" },
];

const CapSummary = (): JSX.Element => {
  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-center font-semibold text-gray-700">
        <BarChart3 className="mr-2 h-5 w-5 text-gray-600" />
        CAP Summary
      </div>

      <div className="grid grid-cols-1 gap-2 text-sm">
        {summary.map((item, i) => (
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
