"use client";

import { Settings } from "lucide-react";
import { Button } from "@/components/common";

export function AuditPlanInsights() {
  return (
    <Button className="bg-primary transition-colors duration-300 hover:bg-primary-hover flex items-center gap-2">
      <Settings className="w-4 h-4" />
      AI Insights
    </Button>
  );
}
