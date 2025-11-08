import { Spinner } from "@/components/ui/spinner";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useNetZeroStore } from "@/lib/stores/netZeroStore"; // Corrected import
import { BreakdownAssetIcon, BreakdownCountriesIcon, BreakdownScopesIcon, BreakdownSitesIcon, BreakdownTier2Icon } from "@/public/assets/ImageSVG";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Assets from "./partials/Assets";
import Countries from "./partials/Countries";
import Scopes from "./partials/Scopes";
import Sites from "./partials/Sites";
import Tier2Factor from "./partials/Tier2Factors";


interface EmissionsBreakdownViewProps {
  target?: string;
  loading: boolean;
  totalEmissions?: any;
  totalEmissionsValue: number;
}



interface TabItem {
  value: string;
  label: string;
  icon: React.ReactElement;
  component: React.ReactElement;
}


export default function EmissionsBreakdownView({
  target,
  loading, // Parent loading state
  totalEmissionsValue,
}: EmissionsBreakdownViewProps) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<string>(target || "Assets");

  // Use individual selectors to prevent infinite loop
  const emissionsBreakdown = useNetZeroStore((state) => state.emissionsBreakdown);
  const isLoadingEmissionsBreakdown = useNetZeroStore((state) => state.isLoadingEmissionsBreakdown);
  const fetchEmissionsBreakdown = useNetZeroStore((state) => state.fetchEmissionsBreakdown);

  const {
    assets_emissions = [],
    scopes_emissions = [],
    countries_emissions = [],
    sites_emissions = [],
    tier2_emissions = [],
  } = emissionsBreakdown || {}; // Use the store state

  useEffect(() => {
    fetchEmissionsBreakdown(); // Call the correct store action
  }, [fetchEmissionsBreakdown]);

  const tabs: TabItem[] = [
    {
      value: "Assets",
      label: t("Assets"),
      icon: (
        <BreakdownAssetIcon
          color={activeTab === "Assets" ? "var(--color-primary)" : "var(--text-muted)"}
        />
      ),
      component: (
        <Assets
          totalEmissionsValue={totalEmissionsValue}
          AssetData={assets_emissions}
          loading={isLoadingEmissionsBreakdown} // Use store's loading state
        />
      ),
    },
    {
      value: "Scopes",
      label: t("Scopes"),
      icon: (
        <BreakdownScopesIcon
          color={activeTab === "Scopes" ? "var(--color-primary)" : "var(--text-muted)"}
        />
      ),
      component: (
        <Scopes
          totalEmissionsValue={totalEmissionsValue}
          ScopesData={scopes_emissions}
          loading={loading} // Uses parent loading prop (as per original logic)
        />
      ),
    },
    {
      value: "Countries",
      label: t("Countries"),
      icon: (
        <BreakdownCountriesIcon
          color={activeTab === "Countries" ? "var(--color-primary)" : "var(--text-muted)"}
        />
      ),
      component: (
        <Countries
          CountriesData={countries_emissions}
          totalEmissionsValue={totalEmissionsValue}
          loading={loading} // Uses parent loading prop
        />
      ),
    },
    {
      value: "Sites",
      label: t("Sites"),
      icon: (
        <BreakdownSitesIcon
          color={activeTab === "Sites" ? "var(--color-primary)" : "var(--text-muted)"}
        />
      ),
      component: (
        <Sites
          SitesData={sites_emissions}
          loading={loading} // Uses parent loading prop
          totalEmissionsValue={totalEmissionsValue}
        />
      ),
    },
    {
      value: "Tier 2 Factor",
      label: t("Tier 2 Factor"),
      icon: (
        <BreakdownTier2Icon
          color={activeTab === "Tier 2 Factor" ? "var(--color-primary)" : "var(--text-muted)"}
        />
      ),
      component: (
        <Tier2Factor
          Tier2FactorData={tier2_emissions}
          totalEmissionsValue={totalEmissionsValue}
          loading={loading} // Uses parent loading prop
        />
      ),
    },
  ];

  return (
    <div className="pb-3">
      <Tabs defaultValue={activeTab} onValueChange={setActiveTab}>
        <TabsList className="static w-full justify-around gap-12 mb-3 overflow-hidden rounded-md h-auto bg-white Provide-a-deeper-dive p-0">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="
                font-bold bg-white flex items-center justify-center
                border-0 text-base text-muted-foreground rounded-none px-2 py-3
                data-[state=active]:text-primary data-[state=active]:border-b-2 
                data-[state=active]:border-primary data-[state=active]:bg-white
                data-[state=active]:shadow-none
                dark:data-[state=active]:bg-[var(--bg-inset)]
                focus-visible:ring-0 focus-visible:ring-offset-0
              "
            >
              <div className="flex items-center justify-center gap-2">
                <p>{tab.icon}</p>
                {tab.label}
              </div>
            </TabsTrigger>
          ))}
        </TabsList>

        {loading ? (
          <Spinner />
        ) : (
          tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="mt-0">
              {tab.component}
            </TabsContent>
          ))
        )}
      </Tabs>
    </div>
  );
}