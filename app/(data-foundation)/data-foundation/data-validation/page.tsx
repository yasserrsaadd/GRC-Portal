"use client";

import { Spinner } from "@/components/ui/spinner";
import { redirect } from "next/navigation";
import { useEffect } from "react";
import { dataValidationTabs } from "./_components/TabsNavigation";

export default function DataValidationPage() {
  
  const defaultTabPath = dataValidationTabs[0].path;

  useEffect(() => {
    redirect(defaultTabPath);
  }, [defaultTabPath]);

  return (
    <div className="flex items-center justify-center h-64">
      <Spinner />
    </div>
  );
}