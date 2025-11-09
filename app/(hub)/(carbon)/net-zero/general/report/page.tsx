"use client";

import YearPicker from "@/components/datesPicker/YearPicker";
import { useNetZeroStore } from "@/lib/stores/netZeroStore";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaQuestionCircle } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";
import ReportHistory from "./_components/ReportHistory";
import Share from "./_components/Share";
import { btnStyle, linkStyle } from "./_components/StaticData";
import ViewPDF from "./_components/ViewPDF";

export default function ReportView() {
  const { t } = useTranslation();
  const [year, setYear] = useState<number | null>(null);
  const [opened, setOpened] = useState(false);
  const [elementsReady, setElementsReady] = useState(false);
  
  const {
    reportData,
    reportHistory,
    isLoadingReport,
    isLoadingReportHistory,
    generateReport,
    getReportHistory,
  } = useNetZeroStore();

  const handleYearChange = (selectedYear: number) => {
    setYear(selectedYear);
    if (selectedYear) {
      generateReport(selectedYear.toString());
    }
  };

  const handleClearYear = () => {
    setYear(null);
    useNetZeroStore.setState({ reportData: null, error: null });
  };

  const getGuideSteps = () => [
    {
      element: ".The-Emissions-Report-section",
      popover: {
        title: t(
          "The Emissions Report section enables you to generate, view, share, and download emissions reports for a selected reporting year."
        ),
        side: "left" as const,
        align: "center" as const,
      },
    },
    {
      element: ".The-Emissions-Report-section-Additional",
      popover: {
        title: t(
          "Additionally, you can access the history of previously generated reports at any time."
        ),
        side: "left" as const,
        align: "center" as const,
      },
    },
    {
      element: ".The-Emissions-Report-section-Select-Reporting-Year",
      popover: {
        title: t("Select Reporting Year"),
        description: t("Choose the desired reporting year"),
        side: "left" as const,
        align: "center" as const,
      },
    },
    {
      element: ".The-Emissions-Report-section-Processess",
      popover: {
        title: t(
          "The system processes the emissions data and compiles it into a full report based on the selected year."
        ),
        side: "left" as const,
        align: "center" as const,
      },
    },
    {
      element: ".The-Emissions-Report-note1",
      popover: {
        title: t("NOTE 1"),
        description: t(
          "Generating reports may take a few seconds depending on the data size."
        ),
        side: "left" as const,
        align: "center" as const,
      },
    },
    {
      element: ".The-Emissions-Report-note2",
      popover: {
        title: t("NOTE 2"),
        description: t(
          "Make sure all relevant data for the selected year is collected and reviewed before generating the final report."
        ),
        side: "left" as const,
        align: "center" as const,
      },
    },
    {
      element: ".The-Emissions-Report-note3",
      popover: {
        title: t("NOTE 3"),
        description: t(
          "Use the Share feature to collaborate efficiently with stakeholders."
        ),
        side: "left" as const,
        align: "center" as const,
      },
    },
  ];

  const getSecondGuideSteps = () => [
    {
      element: ".The-Emissions-View-Report",
      popover: {
        title: t("View Report"),
        description: t("Open and view the generated report."),
        side: "left" as const,
        align: "center" as const,
      },
    },
    {
      element: ".The-Emissions-Share-Report",
      popover: {
        title: t("Share Report"),
        description: t("Share the report link with others"),
        side: "left" as const,
        align: "center" as const,
      },
    },
    {
      element: ".The-Emissions-Download-Report",
      popover: {
        title: t("Download Report"),
        description: t("Download the report for offline use."),
        side: "left" as const,
        align: "center" as const,
      },
    },
    {
      element: ".Have-look-Report-History",
      popover: {
        title: t("Have a look on Report History"),
        description: t("You can revisit or view any historical reports at any time without the need to regenerate."),
        side: "left" as const,
        align: "center" as const,
      },
    },
  ];

  const checkElementsExist = (isSecondGuide = false) => {
    const steps = isSecondGuide ? getSecondGuideSteps() : getGuideSteps();
    const allElementsExist = steps.every((step) => {
      const exists = document.querySelector(step.element);
      return exists;
    });
    return allElementsExist;
  };

  useEffect(() => {
    if (reportData) {
      const observer = new MutationObserver(() => {
        if (checkElementsExist(true)) {
          setElementsReady(true);
          observer.disconnect();
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      return () => observer.disconnect();
    }
  }, [reportData]);

  const startGuide = () => {
    if (!checkElementsExist()) {
      return;
    }

    const driverObj = driver({
      showProgress: true,
      popoverClass: "my-custom-popover-class",
      nextBtnText: "Next",
      prevBtnText: "Back",
      doneBtnText: "Done",
      overlayColor: "rgba(0, 0, 0, 0)",
      progressText: "Step {{current}} of {{total}}",
      steps: getGuideSteps(),
      onDestroyStarted: () => {
        localStorage.setItem("hasSeenReportGuide", "true");
        driverObj.destroy();
      },
    });
    driverObj.drive();
  };

  const startSecondGuide = () => {
    if (!checkElementsExist(true)) {
      return;
    }

    const driverObj = driver({
      showProgress: true,
      popoverClass: "my-custom-popover-class",
      nextBtnText: "Next",
      prevBtnText: "Back",
      doneBtnText: "Done",
      progressText: "Step {{current}} of {{total}}",
      steps: getSecondGuideSteps(),
      onDestroyStarted: () => {
        localStorage.setItem("hasSeenSecondGuide", "true");
        driverObj.destroy();
      },
    });
    driverObj.drive();
  };

  useEffect(() => {
    if (!localStorage.getItem("hasSeenReportGuide") && checkElementsExist()) {
      startGuide();
    }

    return () => {
      const driverObj = driver();
      if (driverObj.isActive()) {
        driverObj.destroy();
      }
    };
  }, []);

  useEffect(() => {
    if (
      reportData &&
      checkElementsExist(true) &&
      !localStorage.getItem("hasSeenSecondGuide")
    ) {
      setTimeout(() => {
        startSecondGuide();
      }, 3000);
    }
  }, [reportData, elementsReady]);

  const handleGuideButtonClick = () => {
    if (reportData) {
      startSecondGuide();
    } else {
      startGuide();
    }
  };

  useEffect(() => {
    getReportHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="">
        <div
          onClick={handleGuideButtonClick}
          style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            cursor: "pointer",
            zIndex: 1000,
          }}
        >
          <div className="h-12 w-12 flex items-center justify-center bg-gradient-to-tr from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] p-1 cursor-pointer rounded-full">
            <FaQuestionCircle
              size={34}
              color="#ffffff"
              className="mx-auto cursor-pointer"
            />
          </div>
        </div>
        <div className="bg-background p-5 my-5 text-foreground rounded-lg md:flex justify-between items-center">
          <p className="md:flex items-start text-2xl font-bold The-Emissions-Report-section The-Emissions-Report-note1 The-Emissions-Report-note2 The-Emissions-Report-note3">
            {t("Emissions Report")}
          </p>
          <span className="text-xs text ml-1 bg-warning-500 py-1 px-2 rounded-full text-primary-foreground md:hidden">
            Setup Required
          </span>
          <div className="bg-primary flex overflow-hidden rounded-xl border border-border-default text-primary-foreground mt-5 lg:mt-0 p-2 relative The-Emissions-Report-section-Select-Reporting-Year">
            <YearPicker
              label="Reporting Year"
              start={2005}
              yearsCount={50}
              selectedYear={year}
              setSelectedYear={handleYearChange}
            />
            {year && (
              <button
                onClick={handleClearYear}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-primary-foreground cursor-pointer z-10"
                aria-label="Clear year"
              >
                <IoMdClose size={18} />
              </button>
            )}
          </div>
        </div>
        <div className="lg:flex justify-between">
          <div className="flex justify-center mb-5">
            <a
              className={`${linkStyle} cursor-pointer The-Emissions-Report-section-Additional Have-look-Report-History`}
              onClick={() => setOpened(true)}
            >
              {t("Report History")}
              <span>
                <HiOutlineDocumentReport size={20} />
              </span>
            </a>
          </div>
          {reportData ? (
            <div className="report-page flex justify-end gap-y-3 flex-wrap mb-[38px]">
              <div className="flex flex-wrap items-center justify-center gap-6">
                <div className="The-Emissions-View-Report">
                  <ViewPDF
                    btnStyle={btnStyle}
                    pdfUrl={reportData?.report_url}
                    text="View Report"
                  />
                </div>
                <div className="The-Emissions-Share-Report">
                  <Share link={reportData?.report_url} />
                </div>
                <div className="The-Emissions-Download-Report">
                  <a
                    className={linkStyle}
                    href={reportData?.report_url}
                    download
                  >
                    {t("Download Report")}
                    <span>
                      <FiDownload className="text-lg" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            isLoadingReport ? (
              <p className="text-center text-muted-foreground">{t("Generating report...")}</p>
            ) : null
          )}
        </div>
        <span className="The-Emissions-Report-section-Processess inline-block text-center w-1 h-1"></span>
        <div className="flex items-center justify-center w-full mx-auto mt-32 img-wrapper max-w-7xl">
          <Image
            src="/assets/images/logo/mountain-logo.png"
            alt="Report"
            width={800}
            height={600}
            className="object-center w-full"
            priority
          />
        </div>
      </div>
      <ReportHistory
        opened={opened}
        onClose={() => setOpened(false)}
        data={reportHistory}
        loading={isLoadingReportHistory}
      />
    </>
  );
}

