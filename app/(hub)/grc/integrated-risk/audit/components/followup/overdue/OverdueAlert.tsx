"use client";

import { AlertCircle } from "lucide-react";
import { type JSX, memo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const OverdueAlert = (): JSX.Element => {
  return (
    <Card className="border border-warning p-4 space-y-2">
      <div className="flex items-center font-semibold">
        <AlertCircle className="mr-2 h-5 w-5" />
        Overdue Actions Alert
      </div>
      <ul className="list-disc list-inside text-sm">
        <li>CAP-2025-002 – 3 days overdue (M. Johnson)</li>
      </ul>
      <Button className="w-full">
        Send Escalation Notice
      </Button>
    </Card>
  );
};

export default memo(OverdueAlert);
