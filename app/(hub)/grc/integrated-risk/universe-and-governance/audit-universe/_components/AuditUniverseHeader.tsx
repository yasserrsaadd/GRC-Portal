import { Settings } from "lucide-react";
import Link from "next/link";

export function AuditUniverseHeader() {

  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-teal-700">
        Audit Universe Registry
      </h1>

      <Link
        href="/grc/integrated-risk/universe-and-governance/audit-universe/configure-fields"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center p-2 rounded-md text-gray-700 bg-[#F3F4F6]"
      >
        <Settings className="h-4 w-4 mr-2" />
        Configure Fields
      </Link>
    </div>
  );
}
