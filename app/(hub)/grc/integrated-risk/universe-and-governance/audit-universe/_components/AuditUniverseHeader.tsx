"use client";

import { Settings } from "lucide-react";
import { useRouter } from "next/navigation";

interface AuditUniverseHeaderProps {
  onConfigurationSaved?: () => void;
}

export function AuditUniverseHeader({ onConfigurationSaved }: AuditUniverseHeaderProps) {
  const router = useRouter();

  const handleConfigureClick = () => {
    router.push('/grc/integrated-risk/universe-and-governance/audit-universe/configure-fields');
  };

  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-3xl font-bold text-[#010D0E] dark:text-[#FFFFFF]">
        Audit Universe
      </h1>

      <button
        onClick={handleConfigureClick}
        className="flex items-center gap-2 px-6 py-3 bg-[#E6E6E6] text-[#556262] rounded-md hover:shadow-md transition font-semibold"
      >
        <Settings className="h-4 w-4 mr-2" />
        Configure Fields
      </button>
    </div>
  );
}
