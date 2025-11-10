"use client";

import { CheckCircle2 } from "lucide-react";
import { memo } from "react";
import SectionHeader from "./SectionHeader";

const modules = [
  {
    title: "IRO Assessment",
    desc: "Risk scores automatically calculated using this matrix",
  },
  {
    title: "Audit Universe",
    desc: "Audit frequency determined by risk appetite zones",
  },
  {
    title: "CAPA Module",
    desc: "Action priority based on underlying risk ratings",
  },
  {
    title: "Mitigation Strategies",
    desc: "Control effectiveness measured by risk score reduction",
  },
  {
    title: "Reporting",
    desc: "All heat maps and dashboards use this configuration",
  },
];

const ConnectedModules = memo(function ConnectedModules() {
  return (
    <div className="overflow-hidden border border-teal-300/50 bg-teal-50 rounded-lg">
      <SectionHeader title="Connected Modules" />
      <div className="p-4 sm:p-6 space-y-2">
        {modules.map((m, i) => (
          <div key={i} className="flex items-start gap-2 text-sm text-foreground">
            <CheckCircle2 className="h-4 w-4 text-teal-600 mt-0.5" />
            <div>
              <span className="font-semibold">{m.title}:</span>{" "}
              <span className="opacity-80">{m.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default ConnectedModules;
