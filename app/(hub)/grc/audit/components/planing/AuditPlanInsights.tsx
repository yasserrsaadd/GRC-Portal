"use client";
import Button from "@/components/core/button";
import { Settings } from "lucide-react";

export function AuditPlanInsights() {
  return (
    <Button className="bg-color-page text-color-primary flex items-center gap-2">
      <Settings className="w-4 h-4" />
      AI Insights
    </Button>
  );
}
