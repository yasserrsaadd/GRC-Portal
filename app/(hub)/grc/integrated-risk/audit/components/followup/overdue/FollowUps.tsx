"use client";

import { JSX, memo } from "react";
import { CalendarDays } from "lucide-react";
import { Card } from "@/components/ui/card";

interface FollowUpItem {
  id: string;
  status: "due" | "missed";
  date: string;
  person: string;
}

const followUps: FollowUpItem[] = [
  { id: "CAP-2025-001", status: "due", date: "07 Mar 2025", person: "L. Smith" },
  { id: "CAP-2025-002", status: "missed", date: "01 Mar 2025", person: "M. Johnson" },
];

const FollowUps = (): JSX.Element => {
  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-center font-semibold text-gray-700">
        <CalendarDays className="mr-2 h-5 w-5 text-gray-600" />
        This Month&apos;s Follow-ups
      </div>

      <div className="space-y-2 text-sm">
        {followUps.map((item) => (
          <div
            key={item.id}
            className={`p-2 border rounded ${
              item.status === "missed"
                ? "bg-yellow-100 text-red-700"
                : "bg-yellow-50"
            }`}
          >
            <span className="font-medium">{item.id}</span> –{" "}
            {item.status === "missed" ? "Missed:" : "Due:"} {item.date} ({item.person})
          </div>
        ))}
      </div>
    </Card>
  );
};

export default memo(FollowUps);
