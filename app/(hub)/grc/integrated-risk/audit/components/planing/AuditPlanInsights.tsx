"use client";

import { Button } from "@/components/common";
import { Settings } from "lucide-react";

export function AuditPlanInsights() {
  return (
    <Button className="bg-primary transition-colors duration-300 hover:bg-primary-hover flex items-center gap-2">
      <Settings className="w-4 h-4" />
      AI Insights
    </Button>
  );
}
