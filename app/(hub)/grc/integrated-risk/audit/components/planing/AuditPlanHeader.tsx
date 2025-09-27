
"use client";

import { Button } from "@/components/common";

export function AuditPlanHeader() {
  return (
    <div className="flex items-center justify-between flex-col lg:flex-row border rounded-md p-3 bg-color-page">
      <div>
        <h1 className="text-2xl font-semibold text-color-primary">Audit Planing</h1>
        <p className="text-sm text-color-secondery">Last saved: - by N/A</p>
      </div>
      <Button variant="OUTLINED" className="text-sm">
        Export Plan
      </Button>
    </div>
  );
}
