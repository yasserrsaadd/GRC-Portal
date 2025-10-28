"use client";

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
import { useState } from "react";
import { useTranslation } from "react-i18next";
// import AutoLoansView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/AutoLoans/page";
// import BusinessLoansView from "@/app/(carbon)/net-zero/financed-emissions/BusinessLoans/page";
import ListedEquityView from "@/app/(carbon)/net-zero/financed-emissions/ListedEquity/page";
// import ProfileAnalysisView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/ProfileAnalysis/page";
// import ProjectFinanceView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/ProjectFinance/page";
// import RealEstateView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/RealEstate/page";
// import SovereignBondsView from "@/app/(hub)/(carbon)/net-zero/financed-emissions/SovereignBonds/page";

const FinancedEmissionsView = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("ProfileAnalysis");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Financed Emissions</h1>
        <p className="text-muted-foreground text-sm">
          PCAF-aligned emission analysis
        </p>
      </div>

      <div className="pb-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full flex border-[#E5E7EB] flex-row justify-center md:justify-around gap-2 p-2 mb-6 rounded-xl shadow-lg bg-background border h-auto flex-wrap">
            <TabsTrigger
              value="ProfileAnalysis"
              className={`w-ful flex flex-row justify-start items-center gap-2 text-base rounded-lg font-normal transition-colors data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=inactive]:text-muted-foreground data-[state=inactive]:bg-muted ${activeTab === "ProfileAnalysis"
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground"
                }`}
            >
              <ProfileAnalytics
                color={activeTab === "ProfileAnalysis" ? "#07838F" : "#8F8F8F"}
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
                color={activeTab === "ListedEquity" ? "#07838F" : "#8F8F8F"}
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
                color={activeTab === "BusinessLoans" ? "#07838F" : "#8F8F8F"}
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
                color={activeTab === "RealEstate" ? "#07838F" : "#8F8F8F"}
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
                color={activeTab === "ProjectFinance" ? "#07838F" : "#8F8F8F"}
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
                color={activeTab === "SovereignBonds" ? "#07838F" : "#8F8F8F"}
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
                color={activeTab === "AutoLoans" ? "#07838F" : "#8F8F8F"}
              />
              <span>{t("Auto Loans")}</span>
            </TabsTrigger>
          </TabsList>

          {/* <TabsContent value="ProfileAnalysis">
            <ProfileAnalysisView />
          </TabsContent> */}

          <TabsContent value="ListedEquity">
            <ListedEquityView />
          </TabsContent>

          {/* <TabsContent value="BusinessLoans">
            <BusinessLoansView />
          </TabsContent> */}

          {/* <TabsContent value="RealEstate">
            <RealEstateView />
          </TabsContent>  */}

          {/* <TabsContent value="ProjectFinance">
            <ProjectFinanceView />
          </TabsContent>

          <TabsContent value="SovereignBonds">
            <SovereignBondsView />
          </TabsContent>

          <TabsContent value="AutoLoans">
            <AutoLoansView />
          </TabsContent> */}
        </Tabs>
      </div>
    </div>
  );
};

export default FinancedEmissionsView;