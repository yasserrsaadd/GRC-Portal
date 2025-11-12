"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import TransportationAndDestributionAnalytic from "./_components/analytics/TransportationAnalytics";
import TransportationAndDistributionForm from "./_components/form/TransportationForm";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";


const TransportationAndDestribution = () => {
  const { t } = useTranslation();
  const [activeSubTab, setActiveSubTab] = useState<"Upstream" | "Downstream">("Upstream");

  const mainTabs = ["Transportation", "Distribution", "Analytics"];

  const [activeMainTab, setActiveMainTab] = useState("Transportation");

  return (
    <div>
      <h5 className="text-primary text-xl font-bold">
        {t("Transportation & Distribution Emissions")}
      </h5>

      <div>
        <Tabs className="mt-5 bg-white dark:bg-[var(--bg-elevated)] border-2 border-border-subtle gap-5 py-3 px-6 mb-6 rounded-lg" value={activeMainTab} onValueChange={setActiveMainTab} defaultValue={mainTabs[0]}>
          <TabsList className="w-full bg-transparent grid lg:grid-cols-3 h-auto gap-4 justify-center">
            {mainTabs.map((tabName) => (
              <TabsTrigger 
                className="w-full 
                    transition-colors duration-200
                    data-[state=active]:border-l-6 
                    data-[state=active]:border-r-0 
                    data-[state=active]:border-b-0 
                    data-[state=active]:border-primary 
                    data-[state=active]:bg-primary-muted/20 
                    dark:data-[state=active]:bg-[var(--brand-800)] 
                    data-[state=active]:border-t-0 
                    data-[state=active]:border-r-transparent
                    hover:bg-gray-100 dark:hover:bg-neutral-700
                    border-gray-200 text-lg font-bold 
                    text-text-muted dark:text-white py-4 px-2" 
                      key={tabName} value={tabName}>
                {t(tabName)}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {activeMainTab == "Analytics" ? (
        <>
        <TransportationAndDestributionAnalytic />
        </>
      ) : (
        <>
          <div
            className="grid lg:grid-cols-2 lg:gap-10 p-6 py-3 gap-5 lg:text-xl mb-5 bg-white dark:bg-[var(--bg-elevated)] rounded-lg border-2 border-neutral-300"
            role="tablist"
          >
            <Button
              className={`text-xl bg-white font-bold border-border-subtle p-6 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200 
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
              className={`text-xl font-bold bg-white border-border-subtle p-6 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200 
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

          <TransportationAndDistributionForm TransportationOrDistribution={activeMainTab as "Transportation" | "Distribution"} upStreamOrDownstream={activeSubTab as "Upstream" | "Downstream"} />
        </>
      )}
    </div>
  );
};

export default TransportationAndDestribution;
