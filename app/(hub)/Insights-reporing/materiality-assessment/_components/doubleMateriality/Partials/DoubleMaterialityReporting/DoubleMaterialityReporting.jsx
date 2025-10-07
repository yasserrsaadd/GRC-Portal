"use client"

import { Spinner } from "@/components/ui/spinner";
import { useDoubleMateriality } from "@/context/DoubleMaterialityContext";
import HistoryPopUp from "../../../HistoryPopUp";
import Share from "../../../Share";
import { btnStyle, linkStyle } from "../../../StaticData";
import ViewPDF from "../../../ViewPDF";
import { Button } from "@/components/ui/button";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { useState } from "react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FaCircle } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { MdHistory } from "react-icons/md";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

export default function DoubleMaterialityReporting() {
  const { getDynamicData, GetDynamicData, lineData } = useDoubleMateriality();
  const [historyOpened, setHistoryOpened] = useState(false);
  useEffect(() => {
    getDynamicData();
  }, []);

  const DonutData = [
    {
      name: "Governance",
      value: GetDynamicData?.categories.Governance,
      color: "red",
    },
    {
      name: "Environment",
      value: GetDynamicData?.categories.Environmental,
      color: "yellow.5",
    },
    {
      name: "Social",
      value: GetDynamicData?.categories.Social,
      color: "green.5",
    },
    {
      name: "Economic",
      value: GetDynamicData?.categories.Economic,
      color: "blue.5",
    },
  ];
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center h-screen">
      {!GetDynamicData ? (
        <Spinner className="size-8 text-[#00C0A9]" />
      ) : (
        <div className="flex flex-col w-full left-section min-h-svh">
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
            {/* donut chart */}
            <div className="flex bg-white p-5 flex-grow md:w-1/2 justify-center flex-col items-center rounded-lg shadow-[0px_0px_10px_0px_#0000001A]">
              <h5 className="font-bold mb-6">Overall readiness score</h5>
              <div className="relative w-48 h-48 flex items-center justify-center">
                <Doughnut
                  data={{
                    datasets: [
                      {
                        data: [
                          (GetDynamicData?.overall_score || 0) * 20,
                          100 - (GetDynamicData?.overall_score || 0) * 20
                        ],
                        backgroundColor: ['#29919B', '#D4E9EB'],
                        borderWidth: 0,
                        cutout: '70%',
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { display: false },
                      tooltip: { enabled: false },
                    },
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-3xl font-bold text-gray-800">
                    {GetDynamicData?.overall_score || 0}
                  </p>
                </div>
              </div>
            </div>

            {/* line chart */}
            {lineData?.length > 0 ? (
              <div className="bg-white flex-grow md:w-1/2 text-center p-5 rounded-lg shadow-[0px_0px_10px_0px_#0000001A]">
                <h5 className="mb-6 font-bold">Progress Tracker</h5>
                <div className="h-[200px]">
                  <Line
                    data={{
                      labels: lineData.map(item => item.date),
                      datasets: [
                        {
                          label: 'Month',
                          data: lineData.map(item => item.Month),
                          borderColor: '#2563eb',
                          backgroundColor: 'rgba(37, 99, 235, 0.1)',
                          fill: true,
                          tension: 0.4,
                          pointRadius: 0,
                          pointHoverRadius: 5,
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { display: false },
                        tooltip: {
                          mode: 'index',
                          intersect: false,
                        },
                      },
                      scales: {
                        x: {
                          display: true,
                          grid: { display: false },
                        },
                        y: {
                          display: true,
                          grid: { color: 'rgba(0, 0, 0, 0.1)' },
                        },
                      },
                      interaction: {
                        mode: 'nearest',
                        axis: 'x',
                        intersect: false,
                      },
                    }}
                  />
                </div>
              </div>
            ) : (
              <Spinner />
            )}
          </div>
          <div className="grid md:grid-cols-3 gap-5 justify-center w-full bg-white rounded-lg p-5">
            <div className="col-span-1 border-e-2 border-gray-400 ">
              <h1 className="text-center font-bold text-base">Topics - Category</h1>
              <div className="md:flex justify-around items-center mt-5">
                <div className="">
                  <p className="flex items-center text-base font-bold">
                    <FaCircle className="text-[#EF4444] me-2" /> {t("governance")}
                  </p>
                  <p className="flex items-center text-base font-bold">
                    <FaCircle className="text-[#EAB308] me-2" /> {t("environment")}
                  </p>
                  <p className="flex items-center text-base font-bold">
                    <FaCircle className="text-[#22C55E] me-2" /> {t("social")}
                  </p>
                  <p className="flex items-center text-base font-bold">
                    <FaCircle className="text-[#3B82F6] me-2" /> {t("economic")}
                  </p>
                </div>

                <div className="mt-5 md:mt-0 w-32 h-32">
                  <Doughnut
                    data={{
                      labels: DonutData.map(item => item.name),
                      datasets: [
                        {
                          data: DonutData.map(item => item.value),
                          backgroundColor: [
                            '#ef4444', // red for Governance
                            '#eab308', // yellow for Environment
                            '#22c55e', // green for Social
                            '#3b82f6', // blue for Economic
                          ],
                          borderWidth: 0,
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { display: false },
                        tooltip: {
                          callbacks: {
                            label: function (context) {
                              return `${context.label}: ${context.parsed}`;
                            },
                          },
                        },
                      },
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="col-span-2">
              <h1 className="text-start font-bold text-base">Top Topics</h1>
              <div>
                {GetDynamicData?.top_5_topics?.map((item, idx) => (
                  <p className="flex items-center text-base font-bold" key={idx}>
                    {`${idx + 1} - ${t(item)}`}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
