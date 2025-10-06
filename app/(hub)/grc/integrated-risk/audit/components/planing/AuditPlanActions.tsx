
"use client";
<<<<<<< HEAD

import { Button } from "@/components/common";

=======
import { Button } from "@/components/common";
>>>>>>> 06d1b579261b361d18687917c64c8f0f23aa3564


export function AuditPlanActions() {
  return (
    <div className="flex items-center justify-end gap-3 mt-6">
      <Button className="bg-color-page text-color-primary">Save</Button>
      <Button className="bg-color-page text-color-primary">Move To Historcial</Button>
      <Button className="bg-color-page text-color-primary">Submit for Approval</Button>
    </div>
  );
}
