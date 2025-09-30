"use client";

import { memo } from "react";
import { Button } from "@/components/ui/button";

interface CapRowProps {
  id: number;
  code: string;
  title: string;
  description: string;
  priority: "High" | "Medium" | "Low";
  evidence: any;
  status: "Pending" | "In Progress" | "Overdue" | "Approved";
  due_at: string;
  auditor: any;
  owner: {
    id: number;
    name: string;
  };
  lastFU: string;
  nextFU: string;
}

function CapTableRowComponent({
  id,
  description,
  owner,
  priority,
  due_at,
  lastFU,
  nextFU,
  status,
}: CapRowProps) {
  const priorityColor =
    priority === "High"
      ? "bg-blue-100 text-blue-700"
      : priority === "Medium"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-700";

  const statusColor =
    status === "In Progress"
      ? "bg-blue-100 text-blue-700"
      : status === "Overdue"
      ? "bg-red-100 text-red-700"
      : "bg-green-100 text-green-700";

  return (
    <tr className="border-b">
      <td>
        <input type="checkbox" />
      </td>
      <td className="font-medium">{id}</td>
      <td>{description}</td>
      <td>{owner.name}</td>
      <td>
        <span className={`px-2 py-1 rounded text-xs ${priorityColor}`}>
          {priority}
        </span>
      </td>
      <td>{new Date(due_at).toLocaleDateString()}</td>
      <td>{lastFU}</td>
      <td>{nextFU}</td>
      <td>
        <span className={`px-2 py-1 rounded text-xs ${statusColor}`}>
          {status}
        </span>
      </td>
      <td className="flex gap-2">
        <Button size="sm" variant="outline">
          View
        </Button>
        <Button size="sm" variant="outline">
          Edit
        </Button>
      </td>
    </tr>
  );
}

export default memo(CapTableRowComponent);
CapTableRowComponent.displayName = "CapTableRow";
