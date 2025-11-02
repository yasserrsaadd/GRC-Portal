"use client";

import { cn } from "@/lib/utils";
import type { Status } from "../../lib/types";


export const statusStyles = {
  Received: {
    dot: "bg-emerald-500",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    label: "Received",
  },
  Sent: {
    dot: "bg-sky-500",
    badge: "bg-sky-50 text-sky-700 border-sky-20",
    label: "Sent",
  },
  Pending: {
    dot: "bg-amber-500 animate-pulse",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    label: "Pending",

  },
  Ready: {
    dot: "bg-zinc-400",
    badge: "bg-zinc-100 text-zinc-700 border-zinc-200",
    label: "Ready",
  },
} satisfies Record<Status, { dot: string; badge: string; label: string }>;

export default function StatusBadge({ status }: { status: Status }) {
  const s = statusStyles[status] ?? statusStyles.Ready;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
        s.badge
      )}
    >
      {s.label}
    </span>
  );
}
