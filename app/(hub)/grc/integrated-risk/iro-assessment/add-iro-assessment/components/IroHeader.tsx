// components/iro/components/IroHeader.tsx
"use client";

import { Button } from "@/components/ui/button";
import { memo } from "react";
import { FiClock, FiSave } from "react-icons/fi";

const IroHeader = memo(function IroHeader() {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Impact, Risk &amp; Opportunity (IRO) Assessment
        </h2>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="rounded-full border-muted-foreground/20 px-3 text-xs font-medium text-muted-foreground"
        >
          <FiClock className="mr-1.5 h-4 w-4" />
          View Change History
        </Button>
        <Button
          size="sm"
          className="rounded-full px-3 text-xs font-semibold shadow-sm"
        >
          <FiSave className="mr-1.5 h-4 w-4" />
          Save
        </Button>
      </div>
    </div>
  );
});

export default IroHeader;
