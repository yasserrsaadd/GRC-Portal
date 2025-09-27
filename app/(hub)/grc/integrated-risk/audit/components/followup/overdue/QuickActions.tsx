"use client";

import { JSX, memo } from "react";
import { Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const QuickActions = (): JSX.Element => {
  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-center font-semibold text-gray-700">
        <Zap className="mr-2 h-5 w-5 text-gray-600" />
        Quick Actions
      </div>

      <div className="flex flex-col gap-2 text-sm">
        <Button variant="outline" size={'sm'} className="justify-start text-[12px]">
          Send Overdue Reminders (1)
        </Button>
        <Button variant="outline"  size={'sm'} className="justify-start text-[12px]">
          Schedule This Month&apos;s Follow-ups
        </Button>
        <Button variant="outline"  size={'sm'} className="justify-start text-[12px]">
          Generate CAP Status Report
        </Button>
      </div>
    </Card>
  );
};

export default memo(QuickActions);
