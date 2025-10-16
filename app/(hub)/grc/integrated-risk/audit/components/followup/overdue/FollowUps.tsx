"use client";

import { CalendarDays } from "lucide-react";
import { type JSX, memo } from "react";
import { Card } from "@/components/ui/card";

// Define the type for followUps for better type safety
interface Owner {
  id: number;
  name: string;
}

interface FollowUpItem {
  id: number;
  code: string;
  due_at: string;
  owner?: Owner | null;
  status: string;
}

interface FollowUpsProps {
  followUps: FollowUpItem[];
}

const FollowUps = ({ followUps }: FollowUpsProps): JSX.Element => {
  return (
    <Card className="p-4 space-y-3 border-strong">
      <div className="flex items-center font-semibold">
        <CalendarDays className="mr-2 h-5 w-5" />
        This Month&apos;s Follow-ups
      </div>

      <div className="space-y-2 text-sm">
        {followUps.length === 0 ? (
          <div className="text-muted-foreground italic">No follow-ups due this month.</div>
        ) : (
          followUps.map((item) => (
            <div
              key={item.id}
              className="p-2 border border-strong rounded"
            >
              <span className="font-medium">{item.code}</span> –{" "}
              Due: {item.due_at ? new Date(item.due_at).toLocaleDateString() : "N/A"}{" "}
              ({item.owner?.name || "Unknown"})
            </div>
          ))
        )}
      </div>
    </Card>
  );
};

export default memo(FollowUps);
