"use client";

import { redirect } from "next/navigation";
import { tabs } from "./_components/TabsNavigation";
import { useEffect } from "react";
import { Spinner } from "@/components/ui/spinner";

export default function page() {
  
  const defaultTabPath = tabs[0].path;

  useEffect(() => {
    redirect(defaultTabPath);
  }, [defaultTabPath]);

  return (
    <div className="flex items-center justify-center h-64">
      <Spinner />
    </div>
  );
}