"use client";

import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import type { Metadata } from "next";
import { useEffect, useState } from "react";
import FindingsShell from "./_components/FindingsShell";
import { getEngagementTree } from "./lib/findings.api";
import type { EngagementItem } from "./lib/schemas/findings.schema";


export const metadata: Metadata = {
  title: "Findings Register",
  robots: { index: false, follow: false },
};


export default function FindingsRegisterPage() {
  const [engagements, setEngagements] = useState<EngagementItem[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function fetchData() {
      try {
        setLoading(true);
        const data = await getEngagementTree(); 
        if (mounted) setEngagements(data);
      } catch (err) {
        console.error("Error loading engagements", err);
        setError("Failed to load data");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchData();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <span className="ml-2 text-sm text-muted-foreground">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="m-8 p-6 text-center text-destructive">
        {error}
      </Card>
    );
  }

  return (
    <div className="w-full">
      <FindingsShell engagements={engagements ?? []} />
    </div>
  );
}
