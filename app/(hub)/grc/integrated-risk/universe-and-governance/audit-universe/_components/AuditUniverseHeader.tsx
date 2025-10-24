"use client";

import { Settings } from "lucide-react";
import { useEffect } from "react";

interface AuditUniverseHeaderProps {
  onConfigurationSaved?: () => void;
}

export function AuditUniverseHeader({ onConfigurationSaved }: AuditUniverseHeaderProps) {

  useEffect(() => {
    // Create BroadcastChannel to listen for configuration updates
    const channel = new BroadcastChannel("audit-universe-config");

    channel.onmessage = (event) => {
      if (event.data?.type === "CONFIGURATION_SAVED") {
        console.log("Configuration saved, refreshing data...");
        onConfigurationSaved?.();
      } else if (event.data?.type === "FOCUS_PARENT") {
        // Focus this window when child tab requests it
        window.focus();
      }
    };

    return () => {
      channel.close();
    };
  }, [onConfigurationSaved]);

  const handleConfigureClick = () => {
    window.open(
      '/grc/integrated-risk/universe-and-governance/audit-universe/configure-fields',
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-3xl font-bold text-[#010D0E] dark:text-[#FFFFFF]">
        Audit Universe
      </h1>

      <button
        onClick={handleConfigureClick}
        className="flex items-center gap-2 px-6 py-3 bg-[#E6E6E6] text-[#556262] rounded-xl hover:shadow-md transition font-semibold"
      >
        <Settings className="h-4 w-4 mr-2" />
        Configure Fields
      </button>
    </div>
  );
}
