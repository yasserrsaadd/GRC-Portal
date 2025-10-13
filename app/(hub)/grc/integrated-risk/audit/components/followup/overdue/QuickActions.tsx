"use client";

import { Zap } from "lucide-react";
import { type JSX, memo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const QuickActions = (): JSX.Element => {
  return (
    <Card className="p-4 space-y-3 border-strong">
      <div className="flex items-center font-semibold">
        <Zap className="mr-2 h-5 w-5" />
        Quick Actions
      </div>

      <div className="flex flex-col gap-2 text-sm">
        <Button variant="outline" size={'sm'} className="border-strong justify-start text-[12px]">
          Send Overdue Reminders (1)
        </Button>
        <Button variant="outline"  size={'sm'} className="border-strong justify-start text-[12px]">
          Schedule This Month&apos;s Follow-ups
        </Button>
        <Button variant="outline"  size={'sm'} className="border-strong justify-start text-[12px]">
          Generate CAP Status Report
        </Button>
      </div>
    </Card>
  );
};

export default memo(QuickActions);
