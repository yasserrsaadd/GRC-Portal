"use client";

import AutoLoansView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/auto-loans/page";
import BusinessLoansView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/BusinessLoans/page";
import ListedEquityView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/ListedEquity/page";
import ProfileAnalysisView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/ProfileAnalysis/page";
import ProjectFinanceView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/ProjectFinance/page";
import RealEstateView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/RealEstate/page";
import SovereignBondsView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/SovereignBonds/page";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AutoLoans,
  BusinessLoans,
  ListedEquity,
  ProfileAnalytics,
  ProjectFinance,
  RealEstate,
  SovereignBonds,
} from "@/public/assets/ImageSVG";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const FinancedEmissionsView = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("ProfileAnalysis");

  useEffect(() => {
    const page = searchParams.get("page");
    if (page) {
      setActiveTab(page);
    }
  }, [searchParams]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    router.push(`?page=${value}`, { scroll: false });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Financed Emissions</h1>
        <p className="text-muted-foreground text-sm">
          PCAF-aligned emission analysis
        </p>
      </div>

      <div className="pb-8">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="w-full flex border-border flex-row justify-center md:justify-around gap-2 p-2 mb-6 rounded-xl shadow-lg bg-background border h-auto flex-wrap">
            <TabsTrigger
              value="ProfileAnalysis"
              className={`w-ful flex flex-row justify-start items-center gap-2 text-base rounded-lg font-normal transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=inactive]:text-muted-foreground data-[state=inactive]:bg-muted ${activeTab === "ProfileAnalysis"
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground"
                }`}
            >
              <ProfileAnalytics
                color={
                  activeTab === "ProfileAnalysis"
                    ? "var(--color-primary)"
                    : "var(--color-text-muted)"
                }
              />

              <span>{t("Profile Analysis")}</span>
            </TabsTrigger>

            <TabsTrigger
              value="ListedEquity"
              className={`flex flex-row justify-start items-center gap-2 text-base rounded-lg font-normal transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=inactive]:text-muted-foreground data-[state=inactive]:bg-muted ${activeTab === "ListedEquity"
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground"
                }`}
            >
              <ListedEquity
                color={activeTab === "ListedEquity" ? "var(--color-primary)"
                  : "var(--color-text-muted)"}
              />
              <span>{t("Listed Equity")}</span>
            </TabsTrigger>

            <TabsTrigger
              value="BusinessLoans"
              className={`flex flex-row justify-start items-center gap-2 text-base rounded-lg font-normal transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=inactive]:text-muted-foreground data-[state=inactive]:bg-muted ${activeTab === "BusinessLoans"
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground"
                }`}
            >
              <BusinessLoans
                color={activeTab === "BusinessLoans" ? "var(--color-primary)"
                  : "var(--color-text-muted)"}
              />
              <span>{t("Business Loans")}</span>
            </TabsTrigger>

            <TabsTrigger
              value="RealEstate"
              className={`flex flex-row justify-start items-center gap-2 text-base rounded-lg font-normal transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=inactive]:text-muted-foreground data-[state=inactive]:bg-muted ${activeTab === "RealEstate"
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground"
                }`}
            >
              <RealEstate
                color={activeTab === "RealEstate" ? "var(--color-primary)" : "var(--color-text-muted)"}
              />
              <span>{t("Real Estate")}</span>
            </TabsTrigger>

            <TabsTrigger
              value="ProjectFinance"
              className={`flex flex-row justify-start items-center gap-2 text-base rounded-lg font-normal transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=inactive]:text-muted-foreground data-[state=inactive]:bg-muted ${activeTab === "ProjectFinance"
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground"
                }`}
            >
              <ProjectFinance
                color={activeTab === "ProjectFinance" ? "var(--color-primary)" : "var(--color-text-muted)"}
              />
              <span>{t("Project Finance")}</span>
            </TabsTrigger>

            <TabsTrigger
              value="SovereignBonds"
              className={`flex flex-row justify-start items-center gap-2 text-base rounded-lg font-normal transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=inactive]:text-muted-foreground data-[state=inactive]:bg-muted ${activeTab === "SovereignBonds"
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground"
                }`}
            >
              <SovereignBonds
                color={activeTab === "SovereignBonds" ? "var(--color-primary)" : "var(--color-text-muted)"}
              />
              <span>{t("Sovereign Bonds")}</span>
            </TabsTrigger>

            <TabsTrigger
              value="AutoLoans"
              className={`flex flex-row justify-start items-center gap-2 text-base rounded-lg font-normal transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=inactive]:text-muted-foreground data-[state=inactive]:bg-muted ${activeTab === "AutoLoans"
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground"
                }`}
            >
              <AutoLoans
                color={activeTab === "AutoLoans" ? "var(--color-primary)" : "var(--color-text-muted)"}
              />
              <span>{t("Auto Loans")}</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="ProfileAnalysis">
            <ProfileAnalysisView />
          </TabsContent>

          <TabsContent value="ListedEquity">
            <ListedEquityView />
          </TabsContent>

          <TabsContent value="BusinessLoans">
            <BusinessLoansView />
          </TabsContent>

          <TabsContent value="RealEstate">
            <RealEstateView />
          </TabsContent>

          <TabsContent value="ProjectFinance">
            <ProjectFinanceView />
          </TabsContent>

          <TabsContent value="SovereignBonds">
            <SovereignBondsView />
          </TabsContent>

          <TabsContent value="AutoLoans">
            <AutoLoansView />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FinancedEmissionsView;