"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import * as React from "react";
import { FiSend } from "react-icons/fi";
import { Status } from "../../lib/types";

export const statusStyles: Record<
  Status,
  { badge: string; dot: string; icon?: React.ReactNode }
> = {
  Received: {
    badge: "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-50",
    dot: "bg-emerald-500",
  },
  Sent: {
    badge: "bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-50",
    dot: "bg-blue-600",
    icon: <FiSend className="size-3.5" />,
  },
  Ready: {
    badge: "bg-zinc-50 text-zinc-800 border border-zinc-200 hover:bg-zinc-50",
    dot: "bg-zinc-600",
  },
};

export default function StatusBadge({ status }: { status: Status }) {
  const s = statusStyles[status];
  return (
    <Badge
      variant="secondary"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        s.badge
      )}
    >
      <span className={cn("size-2.5 rounded-full", s.dot)} />
      {s.icon && <span className="ml-0.5">{s.icon}</span>}
      {status}
    </Badge>
  );
}
