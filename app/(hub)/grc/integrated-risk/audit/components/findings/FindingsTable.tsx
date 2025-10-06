"use client";

import React from "react";
import { ReusableTable, Column } from "../common/ReusableTable";
import { Badge } from "@/components/ui/badge";

type Finding = {
  id: string;
  engagement: string;
  description: string;
  owner: string;
  priority: "High" | "Medium" | "Low";
  status: "Open" | "In Progress" | "Closed";
  due: string;
  age: number;
};

const mockData: Finding[] = [
  {
    id: "FIND-2025-01",
    engagement: "Audit 1",
    description: "Access reviews not automated",
    owner: "alex@company.com",
    priority: "High",
    status: "Open",
    due: "2025-03-30",
    age: 120,
  },
  {
    id: "FIND-2025-02",
    engagement: "Audit 2",
    description: "Critical apps not reviewed",
    owner: "jane@company.com",
    priority: "Medium",
    status: "In Progress",
    due: "2025-04-10",
    age: 60,
  },
];

export default function FindingsTable() {
  const findingsColumns = [
    { key: "id", label: "ID" },
    { key: "engagement", label: "Engagement" },
    { key: "description", label: "Description", hideOnMobile: true },
    { key: "owner", label: "Owner" },
    {
      key: "priority",
      label: "Priority",
      render: (row: Finding) => (
        <Badge
          variant="secondary"
          className={
            row.priority === "High"
              ? "bg-red-100 text-red-600"
              : row.priority === "Medium"
              ? "bg-yellow-100 text-yellow-600"
              : "bg-green-100 text-green-600"
          }
        >
          {row.priority}
        </Badge>
      ),
    },
    { key: "status", label: "Status" },
    { key: "due", label: "Due", hideOnMobile: true },
    { key: "age", label: "Age", hideOnMobile: true },
  ] as const satisfies Column<Finding>[];

  return <div className="mt-10">
    <ReusableTable columns={findingsColumns} data={mockData} />
  </div>;
}
