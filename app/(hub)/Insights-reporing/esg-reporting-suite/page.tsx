import IssbCard from "./_components/ISSBCard";
import { FaClipboardList } from "react-icons/fa6";

const ESGReportingSuite = () => {
      const ISSBReports = [
        "Comprehensive data quality assessment",
        "AI-powered data collection, validation & narrative engine",
        "Exportable outputs for regulatory and stakeholder submissions",
    ];

  return (
    <div className="flex flex-col gap-5 px-2 py-10 w-full">
      <IssbCard
        icon={
          <div className="p-4">
            <FaClipboardList className="text-[#29919B] text-3xl" />
          </div>
        }
        title="ESG Reporting"
        description="Create standardised ESG reports with AI assistance and guided workflows"
        items={ISSBReports}
        btnString="Start New Report"
        link="/Insights-reporing/esg-reporting-suite/reporting-type"
      />
    </div>
  );
};
export default ESGReportingSuite;