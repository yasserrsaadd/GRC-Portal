"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
    Calendar,
    Edit3,
    Eye,
    Link2,
    Trash2,
    User,
} from "lucide-react";
import { memo, useState } from "react";

type TabKey = "findings" | "workingPapers";

/* =========================
   🔹 Findings data (exactly like screenshot)
   ========================= */

interface FindingRecord {
  id: string;
  title: string;
  description: string;
  linkedPapers: string;
  owner: string;
  due: string;
  priority: "High" | "Medium";
  status: "Open" | "In Progress";
}

const FINDINGS_RECORDS: ReadonlyArray<FindingRecord> = [
  {
    id: "F-001",
    title: "Segregation of Duties Issue",
    description:
      "Conflicting roles within SAP for vendor creation and payment.",
    linkedPapers: "WP-005",
    owner: "John Doe",
    due: "2025-12-01",
    priority: "High",
    status: "Open",
  },
  {
    id: "F-002",
    title: "Vendor Master Data Controls",
    description:
      "Missing secondary review for new vendor onboarding.",
    linkedPapers: "WP-002, WP-003",
    owner: "John Doe",
    due: "2025-12-01",
    priority: "Medium",
    status: "In Progress",
  },
];

/* =========================
   🔹 Working Paper data (exactly like screenshot)
   ========================= */

interface WorkingPaperRecord {
  id: string;
  title: string;
  linkedPapers: string;
  owner: string;
  version: string;
  updated: string;
  status: "Draft";
}

const WORKING_PAPERS_RECORDS: ReadonlyArray<WorkingPaperRecord> = [
  {
    id: "WP-120",
    title: "GL Reconciliation Test",
    linkedPapers: "WP-005",
    owner: "Sara",
    version: "v0.9",
    updated: "2024-11-09",
    status: "Draft",
  },
];

const RecordsSection = memo(function RecordsSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("findings");

  const isFindings = activeTab === "findings";

  return (
    <section className="mt-6 space-y-4 bg-white shadow-xl p-6 rounded-xl">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-wide text-black">
          Records
        </h2>

        {/* Tabs – Findings / Working Papers (top-right) */}
        <div className="flex gap-2 text-xs">
          <Badge
            role="button"
            variant={isFindings ? "default" : "outline"}
            onClick={() => setActiveTab("findings")}
            className={cn(
              "p-1.5 cursor-pointer rounded-full px-4",
              isFindings && "shadow-sm"
            )}
          >
            Findings
          </Badge>
          <Badge
            role="button"
            variant={!isFindings ? "default" : "outline"}
            onClick={() => setActiveTab("workingPapers")}
            className={cn(
              "p-1.5 cursor-pointer rounded-full px-4",
              !isFindings && "shadow-sm"
            )}
          >
            Working Papers
          </Badge>
        </div>
      </div>

      {/* ✅ Animated switch between Findings / Working Papers */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="grid gap-4 md:grid-cols-2"
        >
          {isFindings
            ? FINDINGS_RECORDS.map((r) => (
                <Card
                  key={r.id}
                  className="flex flex-col justify-between p-4 hover:shadow-md transition-all bg-white border-border-strong"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold">
                        {r.id} – {r.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {r.description}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-1">
                        Linked Papers: {r.linkedPapers}
                      </p>
                    </div>

                    {/* icons row (eye, edit, link, delete) */}
                    <div className="flex items-center gap-2 text-muted-foreground mt-1">
                      <Eye className="h-3.5 w-3.5" />
                      <Edit3 className="h-3.5 w-3.5 text-emerald-500" />
                      <Link2 className="h-3.5 w-3.5 text-emerald-500" />
                      <Trash2 className="h-3.5 w-3.5 text-destructive" />
                    </div>
                  </div>

                  {/* meta + chips */}
                  <div className="mt-0">
                    <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {r.owner}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Due: {r.due}
                      </span>
                    </div>

                    <div className="mt-2 flex gap-2">
                      <Badge
                        className={cn(
                          "rounded-full px-4 py-1 text-[11px] font-medium shadow-none",
                          r.priority === "High" &&
                            "bg-sky-100 text-sky-700",
                          r.priority === "Medium" &&
                            "bg-amber-100 text-amber-700"
                        )}
                      >
                        {r.priority}
                      </Badge>
                      <Badge
                        className={cn(
                          "rounded-full px-4 py-1 text-[11px] font-medium shadow-none",
                          r.status === "Open" &&
                            "bg-emerald-100 text-emerald-700",
                          r.status === "In Progress" &&
                            "bg-amber-100 text-amber-700"
                        )}
                      >
                        {r.status}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))
            : WORKING_PAPERS_RECORDS.map((r) => (
                <Card
                  key={r.id}
                  className="flex flex-col justify-between p-4 hover:shadow-md transition-all bg-white border-border-strong"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold">
                        {r.id} – {r.title}
                      </h3>
                      <p className="text-[11px] text-muted-foreground mt-1">
                        Linked Papers: {r.linkedPapers}
                      </p>
                    </div>

                    {/* icons row (eye, edit, link, delete) */}
                    <div className="flex items-center gap-2 text-muted-foreground mt-1">
                      <Eye className="h-3.5 w-3.5" />
                      <Edit3 className="h-3.5 w-3.5 text-emerald-500" />
                      <Link2 className="h-3.5 w-3.5 text-emerald-500" />
                      <Trash2 className="h-3.5 w-3.5 text-destructive" />
                    </div>
                  </div>

                  {/* meta + Draft pill */}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {r.owner}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="inline-block h-3 w-3 rounded-sm border border-border-strong" />
                        Version: {r.version}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Updated: {r.updated}
                      </span>
                    </div>
                  </div>

                  <Badge
                    variant="outline"
                    className="rounded-full px-6 py-1 text-[11px] font-medium bg-muted shadow-none"
                  >
                    {r.status}
                  </Badge>
                </Card>
              ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
});

export default RecordsSection;
