"use client";
import { Button } from "@/components/common";


export function EngagementsHeader() {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-xl font-semibold text-color-primary">Engagements</h2>
      <Button className="bg-color-page text-white hover:opacity-90">
        + New Engagement
      </Button>
    </div>
  );
}
