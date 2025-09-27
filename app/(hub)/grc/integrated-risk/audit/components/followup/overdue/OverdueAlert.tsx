"use client";

import { JSX, memo } from "react";
import { AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const OverdueAlert = (): JSX.Element => {
  return (
    <Card className="border-red-200 bg-red-50 p-4 space-y-2">
      <div className="flex items-center text-red-700 font-semibold">
        <AlertCircle className="mr-2 h-5 w-5" />
        Overdue Actions Alert
      </div>
      <ul className="list-disc list-inside text-sm text-gray-700">
        <li>CAP-2025-002 – 3 days overdue (M. Johnson)</li>
      </ul>
      <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
        Send Escalation Notice
      </Button>
    </Card>
  );
};

export default memo(OverdueAlert);
