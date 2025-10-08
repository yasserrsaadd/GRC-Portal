"use client";

import { AlertCircle } from "lucide-react";
import { type JSX, memo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Define the correct prop interface for the component
interface OverdueAlertProps {
  remediations: any[];
}

const OverdueAlert = ({ remediations }: OverdueAlertProps): JSX.Element => {
  return (
    <Card className="border border-warning p-4">
      <div className="flex items-center font-semibold">
        <AlertCircle className="mr-2 h-5 w-5" />
        Overdue Actions Alert
      </div>
      <ul className="list-disc list-inside text-sm">
        {remediations && remediations.length > 0 ? (
          remediations.map((remediation: any) => {
            // Calculate days overdue
            const dueDate = new Date(remediation.due_at);
            const now = new Date();
            // Only show if overdue
            const daysOverdue = Math.floor((now.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
            if (daysOverdue > 0) {
              return (
                <li className="my-3" key={remediation.id}>
                  {remediation.code} – {daysOverdue} day{daysOverdue !== 1 ? "s" : ""} overdue ({remediation.owner?.name || "Unknown"})
                </li>
              );
            }
            return null;
          })
        ) : (
          <li>No overdue actions.</li>
        )}
      </ul>
      {/* <Button className="w-full">
        Send Escalation Notice
      </Button> */}
    </Card>
  );
};

export default memo(OverdueAlert);
