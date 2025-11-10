import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import UpstreamAnalytics from "./UpstreamAnalytics";

const TransportationAndDestributionAnalytic = () => {
  const [activeSubTab, setActiveSubTab] = useState("Upstream");
  const { t } = useTranslation();

  return (
    <>
      <div
        className="grid lg:grid-cols-2 lg:gap-10 p-6 py-3 gap-5 lg:text-xl mb-5 bg-white rounded-lg border-2 border-neutral-300 dark:bg-[var(--bg-elevated)]"
        role="tablist"
      >
            <Button
              className={`text-xl border-neutral-300 p-6 rounded-xl flex items-center justify-center gap-2 font-bold transition-colors duration-200
                    ${
                      "Upstream" === activeSubTab
                        ? "bg-primary text-white hover:bg-primary"
                        : "text-black hover:bg-gray-100 border-2 bg-white dark:bg-primary-muted dark:hover:bg-neutral-800"
                    }
                    `}
              onClick={() => setActiveSubTab("Upstream")}
              role="tab"
              aria-selected={"Upstream" === activeSubTab}
              aria-controls={`tabpanel-Upstream`}
            >
              {t("Upstream")}
            </Button>

            <Button
              className={`text-xl font-bold border-neutral-300 p-6 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200
                    ${
                      "Downstream" === activeSubTab
                        ? "bg-primary text-white hover:bg-primary"
                        : "text-black hover:bg-gray-100 border-2 bg-white dark:bg-primary-muted dark:hover:bg-neutral-800"
                    }
                    `}
              onClick={() => setActiveSubTab("Downstream")}
              role="tab"
              aria-selected={"Downstream" === activeSubTab}
              aria-controls={`tabpanel-Downstream`}
            >
              {t("Downstream")}
            </Button>
      </div>

      {activeSubTab === "Upstream" && <UpstreamAnalytics />}
      {/* Render DownstreamAnalytics when ready */}
      {activeSubTab === "Downstream" && <UpstreamAnalytics />} {/* Fallback to Upstream for now */}
    </>
  );
};

export default TransportationAndDestributionAnalytic;
