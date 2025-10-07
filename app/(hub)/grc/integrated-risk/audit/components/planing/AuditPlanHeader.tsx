"use client";

import { Button } from "@/components/common";
import Heading from "../common/Heading";
export function AuditPlanHeader() {
  return (
    <>
      <div className="flex items-center justify-between flex-col lg:flex-row border border-[#e5e7eb] rounded-md p-3 bg-color-page">
        <div>
          <Heading title="Audit Planing" />
        </div>

        <Button variant="OUTLINED" className="text-sm">
          Export Plan
        </Button>
      </div>
      <div className=" p-4 relative border border-[#e5e7eb] rounded-md">
        <p className="absolute left-0 top-0 w-2 h-full bg-[#2cab65]"/>
        <p className="font-semibold ml-3 text-base">Last saved: Oct 04, 2025, 02:32 PM by Mo Salah</p>
      </div>
      <Button variant="outlined" className="text-sm">
        Export Plan
      </Button>
    </>
  );
}
