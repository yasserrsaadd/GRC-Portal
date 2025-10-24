import { Settings } from "lucide-react";
import Link from "next/link";

export function AuditUniverseHeader() {

  return (
    <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-[#010D0E] dark:text-[#FFFFFF]">
          Audit Universe
        </h1>

      <Link
        href="/grc/integrated-risk/universe-and-governance/audit-universe/configure-fields"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-6 py-3 bg-[#E6E6E6] text-[#556262] rounded-xl hover:shadow-md transition font-semibold"
      >
        <Settings className="h-4 w-4 mr-2" />
        Configure Fields
      </Link>
    </div>
  );
}
