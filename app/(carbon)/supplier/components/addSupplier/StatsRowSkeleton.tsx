
"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { memo } from "react";

export const StatsRowSkeleton = memo(function StatsRowSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <Card key={i} className="border shadow-none">
          <CardContent className="flex items-center justify-between p-5">
            <div className="flex-1">
              <Skeleton className="h-3 w-28 mb-2" />
              <Skeleton className="h-6 w-24" />
            </div>
            <Skeleton className="h-5 w-5 rounded" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
});
