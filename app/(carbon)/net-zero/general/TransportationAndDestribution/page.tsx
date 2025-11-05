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
      <h5 className="text-[#05808b] text-xl font-bold">
        {t("Transportation & Distribution Emissions")}
      </h5>

      <div>
        <Tabs className="mt-5 bg-[#FFFFFF] dark:bg-[#282828] border-2 border-[#E8E7EA] gap-5 py-3 px-6 mb-6 rounded-lg" value={activeMainTab} onValueChange={setActiveMainTab} defaultValue={mainTabs[0]}>
          <TabsList className="w-full grid lg:grid-cols-3 h-auto gap-4 justify-center">
            {mainTabs.map((tabName) => (
              <TabsTrigger 
                className="w-full 
                    data-[state=active]:border-l-[#05808b] data-[state=active]:border-l-6 
                    data-[state=active]:bg-[#07838f1a] dark:data-[state=active]:bg-[#054a4e] 
                    data-[state=active]:border-y-transparent data-[state=active]:border-r-transparent
                    hover:bg-gray-100 dark:hover:bg-neutral-700
                    border-neutral-300 text-lg font-bold 
                    text-[#5a5a5a] dark:text-white py-4 px-2" 
                      key={tabName} value={tabName}>
                {t(tabName)}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {/* You will also need <TabsContent> components 
            <TabsContent value="tab1">Content for Tab 1.</TabsContent>
            <TabsContent value="tab2">Content for Tab 2.</TabsContent>
          */}
        </Tabs>
      </div>

      {activeMainTab == "Analytics" ? (
        <>
        <TransportationAndDestributionAnalytic />
        </>
      ) : (
        <>
          <div
            className="grid lg:grid-cols-2 lg:gap-10 p-6 py-3 gap-5 lg:text-xl mb-5 bg-[#FFFFFF] dark:bg-[#282828] rounded-lg border-2 border-neutral-300"
            role="tablist"
          >
            <Button
              className={`text-xl font-bold border-neutral-300 p-6 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200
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

          {["Transportation", "Distribution"].includes(activeMainTab) && (
            <TransportationAndDistributionForm
              TransportationOrDistribution={activeMainTab as "Transportation" | "Distribution"}
              upStreamOrDownstream={activeSubTab}
            />
          )}
        </>
      )}
    </div>
  );
};

export default TransportationAndDestribution;
