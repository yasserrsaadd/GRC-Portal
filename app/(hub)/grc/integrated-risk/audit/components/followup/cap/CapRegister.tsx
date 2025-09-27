"use client";

import { memo } from "react";
import CapTableRow from "./CapTableRow";

function CapRegisterComponent() {
  const data = [
    {
      id: "CAP-2025-001 FND-2025-01",
      description:
        "Implement automated access review process for critical applications",
      owner: "J. Smith IT Director",
      priority: "High" as const,
      dueDate: "15 Mar 2025",
      lastFU: "28 Feb 2025",
      nextFU: "07 Mar 2025",
      status: "In Progress" as const,
    },
    {
      id: "CAP-2025-002 FND-2025-02",
      description:
        "Strengthen IT access management controls and documentation",
      owner: "M. Johnson Security Mgr",
      priority: "High" as const,
      dueDate: "28 Feb 2025",
      lastFU: "21 Feb 2025",
      nextFU: "01 Mar 2025",
      status: "Overdue" as const,
    },
    {
      id: "CAP-2025-003 FND-2025-03",
      description:
        "Address user access control gaps through enhanced segregation",
      owner: "R. Wilson Operations",
      priority: "Medium" as const,
      dueDate: "30 Apr 2025",
      lastFU: "15 Mar 2025",
      nextFU: "15 Mar 2025",
      status: "Approved" as const,
    },
  ];

  return (
    <div className="p-4 bg-white border rounded-md mt-4">
      <h2 className="font-semibold text-lg mb-4">CAP Register</h2>

      {/* Tabs */}
      <div className="flex gap-4 border-b mb-4">
        <button className="text-blue-600 border-b-2 border-blue-600 pb-2">
          All (4)
        </button>
        <button className="pb-2">Overdue (1)</button>
        <button className="pb-2">High Priority (2)</button>
        <button className="pb-2">Due This Week (1)</button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th>
                <input type="checkbox" />
              </th>
              <th>CAP ID</th>
              <th>Description</th>
              <th>Owner</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Last F/U</th>
              <th>Next F/U</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <CapTableRow key={row.id} {...row} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default memo(CapRegisterComponent);
CapRegisterComponent.displayName = "CapRegister";
