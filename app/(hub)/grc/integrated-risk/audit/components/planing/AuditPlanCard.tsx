"use client";

<<<<<<< HEAD

import { Button } from "@/components/common";
=======
import { Button } from "@/components/ui/button";
>>>>>>> 06d1b579261b361d18687917c64c8f0f23aa3564
import { FiFileText, FiDownload } from "react-icons/fi";


interface AuditPlanCardProps {
  year: string;
  name: string;
  summary: string;
  kris: string;
  method: string;
  resources: number;
  annualHours: number;
  plannedHours: number;
  status: string;
}

export function AuditPlanCard({
  year,
  name,
  summary,
  kris,
  method,
  resources,
  annualHours,
  plannedHours,
  status,
}: AuditPlanCardProps) {
  return (
    <div className="border-l-4 border-color-default bg-white shadow-sm rounded-md p-4 mb-4">
      <div className="flex items-center gap-2 font-semibold text-color-primary mb-2">
        <FiFileText className="h-5 w-5" />
        {year} Annual Audit Plan -
      </div>

      <div className="text-sm space-y-1 text-color-primary">
        <p>
          <span className="font-semibold">Name:</span> {name}
        </p>
        <p>
          <span className="font-semibold">Summary:</span> {summary}
        </p>
        <p>
          <span className="font-semibold">KRIs:</span> {kris}
        </p>
        <p>
          <span className="font-semibold">Method:</span> {method}
        </p>
        <p>
          <span className="font-semibold">Resources:</span> {resources}
        </p>
        <p>
          <span className="font-semibold">Annual Hours per Resource:</span>{" "}
          {annualHours}
        </p>
        <p>
          <span className="font-semibold">Planned Hours:</span> {plannedHours}
        </p>
        <p>
          <span className="font-semibold">Status:</span> {status}
        </p>
      </div>

      <div className="flex gap-4 mt-3">
        <Button variant="GHOST" className="text-color-primary">
          <FiFileText className="h-4 w-4 mr-1" />
          View Full Plan
        </Button>
        <Button variant="GHOST" className="text-color-primary">
          <FiDownload className="h-4 w-4 mr-1" />
          Download
        </Button>
      </div>
    </div>
  );
}
