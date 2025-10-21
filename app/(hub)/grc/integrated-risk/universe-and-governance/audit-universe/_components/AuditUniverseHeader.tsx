import { Settings } from "lucide-react";
import Link from "next/link";

export function AuditUniverseHeader() {

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
          Audit Universe Registry
        </h1>
        <p className="text-gray-600 mt-1">Manage and monitor all auditable entities</p>
      </div>

      <Link
        href="/grc/integrated-risk/universe-and-governance/audit-universe/configure-fields"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 rounded-xl hover:shadow-md transition font-semibold"
      >
        <Settings className="h-4 w-4 mr-2" />
        Configure Fields
      </Link>
    </div>
  );
}
