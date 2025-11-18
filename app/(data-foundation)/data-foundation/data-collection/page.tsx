"use client";

import { dataCollectionTabs } from "@/components/dataFoundation/dataCollection/TabsNavigation";
import { Spinner } from "@/components/ui/spinner";
import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function DataCollectionPage() {
  
  const defaultTabPath = dataCollectionTabs[0].path;

  useEffect(() => {
    redirect(defaultTabPath);
  }, [defaultTabPath]);

  return (
    <div className="flex items-center justify-center h-64">
      <Spinner />
    </div>
  );
}