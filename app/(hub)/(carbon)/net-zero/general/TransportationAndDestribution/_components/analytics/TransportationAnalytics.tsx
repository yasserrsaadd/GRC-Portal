import { useState } from "react";
import UpstreamAnalytics from "./UpstreamAnalytics";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

const TransportationAndDestributionAnalytic = () => {
  const [activeSubTab, setActiveSubTab] = useState("Upestream");
  const { t } = useTranslation();

  return (
    <>
      <div
        className="grid lg:grid-cols-2 lg:gap-10 p-6 py-3 gap-5 lg:text-xl mb-5 bg-white rounded-lg border-2 border-neutral-300 dark:bg-[#282828]"
        role="tablist"
      >
            <Button
              className={`text-xl border-neutral-300 p-6 rounded-xl flex items-center justify-center gap-2 font-bold transition-colors duration-200
                    ${
                      "Upstream" === activeSubTab
                        ? "bg-[#05808b] text-white"
                        : "hover:bg-gray-100 border-2"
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
                        ? "bg-[#05808b] text-white"
                        : "hover:bg-gray-100 border-2 "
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

      <UpstreamAnalytics />
      {/* <DownstreamAnalytics /> */}
    </>
  );
};

export default TransportationAndDestributionAnalytic;
