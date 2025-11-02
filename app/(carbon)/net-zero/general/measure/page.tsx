"use client";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useNetZeroStore } from "@/lib/stores/netZeroStore";
import { MeasurDocumentcloudIcon, MeasureWindIcon } from "@/public/assets/ImageSVG";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import EmissionsBreakdownView from "./_components/EmissionsBreakdown";
import EmissionsOverView from "./_components/EmissionsOverview";


interface MeasureViewProps {

  target?: string;
}

interface TabItem {
  value: string;
  label: string;
  icon: React.ReactElement;
  component: React.ReactElement;
}

export default function MeasureView({ target }: MeasureViewProps) {
  const { t } = useTranslation();
  const isLoadingEmissionsBreakdown = useNetZeroStore((state) => state.isLoadingEmissionsBreakdown);

  const [activeTab, setActiveTab] = useState<string>(
    target || "emissions-overview"
  );
  const [totalEmissionsValue, setTotalEmissionsValue] = useState<number>(0);

  const tabs: TabItem[] = [
    {
      value: "emissions-overview",
      label: t("Emissions Overview"),
      icon: (
        <MeasureWindIcon
          color={activeTab === "emissions-overview" ? "var(--primary)" : "var(--text-muted)"}
        />
      ),
      component: (
        <EmissionsOverView
          activeTab={activeTab}
          setTotalEmissionsValue={setTotalEmissionsValue}
        />
      ),
    },
    {
      value: "emissions-breakdown",
      label: t("Emissions Breakdown"),
      icon: (
        <MeasurDocumentcloudIcon
          color={activeTab === "emissions-breakdown" ? "var(--primary)" : "var(--text-muted)"}
        />
      ),
      component: (
        <EmissionsBreakdownView
          totalEmissionsValue={totalEmissionsValue}
          loading={isLoadingEmissionsBreakdown}
        />
      ),
    },
  ];

  return (
      <div className="pb-3">
        <Tabs defaultValue={activeTab} onValueChange={setActiveTab}>
          <TabsList className="static The-Measure-stage-consists-of-two-main-parts grid lg:grid-cols-2 gap-3 mb-3 w-full overflow-hidden rounded-md lg:justify-start text-primary h-auto bg-transparent py-2">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="
                  rounded-lg font-bold bg-white flex items-center justify-center 
                  border-0 md:w-auto text-base shadow-md text-text-muted px-4
                  data-[state=active]:border-s-8 data-[state=active]:border-primary 
                  data-[state=active]:text-primary data-[state=active]:shadow-md 
                  data-[state=active]:bg-white dark:data-[state=active]:bg-[var(--bg-inset)] focus-visible:ring-0 
                  focus-visible:ring-offset-0"
              >
                <div className="flex items-center justify-center gap-2">
                  <p className="p-2 bg-[var(--bg-inset)] rounded-full">{tab.icon}</p>
                  {tab.label}
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className=" mt-0">
              {tab.component}
            </TabsContent>
          ))}
        </Tabs>
        {/* <EmissionsOverView
          totalEmissions={totalEmissions?.emissions_overview}
          loading={loading}
          activeTab={activeTab}
        /> */}
      </div>
  );
}