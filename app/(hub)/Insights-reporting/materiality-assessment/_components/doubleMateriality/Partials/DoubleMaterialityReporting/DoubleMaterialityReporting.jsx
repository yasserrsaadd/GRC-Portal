"use client"

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useDoubleMateriality } from "@/context/DoubleMaterialityContext";
import { useEffect, useState } from "react";
import { FiDownload } from "react-icons/fi";
import { MdHistory } from "react-icons/md";
import HistoryPopUp from "../../../HistoryPopUp";
import Share from "../../../Share";
import { btnStyle, linkStyle } from "../../../StaticData";
import ViewPDF from "../../../ViewPDF";
import ProgressTrackerChart from "./_components/ProgressTrackerChart";
import ReadinessScoreChart from "./_components/ReadinessScoreChart";
import TopTopics from "./_components/TopTopics";
import CategoriesChart from "./_components/CategoriesChart";

export default function DoubleMaterialityReporting() {
  const { getDynamicData, GetDynamicData, lineData } = useDoubleMateriality();
  const [historyOpened, setHistoryOpened] = useState(false);
  useEffect(() => {
    getDynamicData();
  }, []);

  const categoriesChartConfig = {
    Governance: {
      label: "Governance",
      color: "#ef4444",
    },
    Environment: {
      label: "Environment",
      color: "#eab308",
    },
    Social: {
      label: "Social",
      color: "#22c55e",
    },
    Economic: {
      label: "Economic",
      color: "#3b82f6",
    },
  };
  return (
    <div className="flex items-center justify-center h-screen">
      {!GetDynamicData ? (
        <Spinner className="size-8 text-[#00C0A9]" />
      ) : (
        <div className="flex flex-col w-full left-section mt-5 min-h-svh">
          <div className="report-page flex flex-col lg:flex-row items-center lg:justify-between gap-y-3 flex-wrap mb-[38px]">
            <div>
              <HistoryPopUp
                open={historyOpened}
                onOpenChange={setHistoryOpened}
                assessmentType="Double Materiality"
              >
                <Button className={`${linkStyle}`}>
                  <MdHistory className="me-1" />
                  Assessment History
                </Button>
              </HistoryPopUp>
            </div>
            <div className="flex flex-col lg:flex-row items-center justify-center gap-6">

              <ViewPDF
                btnStyle={
                  GetDynamicData?.pdf_url
                    ? btnStyle
                    : "border-[1px] flex items-center px-2  h-[56px] w-[195px]  justify-center text-[17px] font-bold rounded-lg text-white border-[#D1D5DB] bg-[#D1D5DB] hover:text-white hover:bg-[#D1D5DB] cursor-not-allowed"
                }
                pdfUrl={GetDynamicData?.pdf_url}
                text={"View Report"}
                disabled={!GetDynamicData?.pdf_url && true}
              />

              <Share
                link={GetDynamicData?.pdf_url}
                btnStyle={
                  GetDynamicData?.pdf_url
                    ? btnStyle
                    : "border-[1px] flex items-center px-2  h-[56px] w-[195px]  justify-center text-[17px] font-bold rounded-lg text-white border-[#D1D5DB] bg-[#D1D5DB] hover:text-white hover:bg-[#D1D5DB] cursor-not-allowed"
                }
                disabled={!GetDynamicData?.pdf_url && true}
              />
              <Button
                className={
                  GetDynamicData?.pdf_url
                    ? linkStyle
                    : "border-[1px] flex items-center px-2  h-[56px] w-[195px]  justify-center text-[17px] font-bold rounded-lg text-white border-[#D1D5DB] bg-[#D1D5DB] hover:text-white hover:bg-[#D1D5DB] cursor-not-allowed"
                }
                href={GetDynamicData?.pdf_url}
                download
                disabled={!GetDynamicData?.pdf_url ? true : false}
              >
                Download Report
                <span>
                  <FiDownload className="text-lg ms-1" />
                </span>
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap mt-5 mb-7 gap-9 md:flex-nowrap">
            <ReadinessScoreChart GetDynamicData={GetDynamicData} />
            <ProgressTrackerChart lineData={lineData} />
          </div>
          <div className="grid md:grid-cols-3 gap-5 justify-center w-full rounded-lg p-5 border">
            <CategoriesChart GetDynamicData={GetDynamicData} />
            <TopTopics GetDynamicData={GetDynamicData} />
          </div>
        </div>
      )}
    </div>
  );
}
