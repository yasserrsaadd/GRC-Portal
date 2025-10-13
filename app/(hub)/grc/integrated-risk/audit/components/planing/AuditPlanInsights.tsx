"use client";

import { Settings } from "lucide-react";
import { Button } from "@/components/common";

export function AuditPlanInsights() {
  return (
    <Button className="bg-[#066e78] transition-colors duration-300 hover:bg-[#066e78]/85 flex items-center gap-2">
      <Settings className="w-4 h-4" />
      AI Insights
    </Button>
  );
}
