
"use client";

import { Button } from "@/components/common";



export function AuditPlanActions() {
  return (
    <div className="flex items-center justify-end gap-3 mt-6">
      <Button className="bg-color-page text-color-primary">Save</Button>
      <Button className="bg-color-page text-color-primary">Move To Historcial</Button>
      <Button className="bg-color-page text-color-primary">Submit for Approval</Button>
    </div>
  );
}
