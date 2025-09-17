"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { FiChevronDown } from "react-icons/fi";

import { AuditPlanCard } from "./AuditPlanCard";

export function AuditPlanHistory() {
  return (
    <Collapsible defaultOpen>
      <div className="flex items-center justify-between cursor-pointer border-b pb-2">
        <h2 className="text-lg font-semibold text-color-primary">
          Historical Audit Plans
        </h2>
        <CollapsibleTrigger asChild>
          <FiChevronDown className="h-5 w-5 text-color-primary" />
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent className="mt-4">
        <AuditPlanCard
          year="2025"
          name="sdfsd"
          summary="asdfsdf"
          kris="ewrq"
          method="Risk Based (All Std 9.4)"
          resources={1}
          annualHours={143}
          plannedHours={140}
          status="Draft"
        />

        <AuditPlanCard
          year="2025"
          name="Test"
          summary="Test"
          kris="Test"
          method="Risk Based (All Std 9.4)"
          resources={12}
          annualHours={10}
          plannedHours={10}
          status="Archived"
        />
      </CollapsibleContent>
    </Collapsible>
  );
}
