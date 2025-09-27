"use client"

import AccordionDemo from "../../_components/Issb/LastReport/Accordion";
import { useSearchParams, useParams } from 'next/navigation';

const PreviousReport = () => {
  const searchParams = useSearchParams();
  const params = useParams();

  const reportId = params.reportId as string;
  const previousReportid = reportId;
  const framework = searchParams.get("framework") || '';


  if (!previousReportid) {
    console.warn("No report ID found, redirecting to home...");
    return (
      <div className="text-center mt-10">
        No report selected. Please select a report from the list.
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-10">
      <AccordionDemo
        previousReportid={previousReportid}
        framework={framework}
      />
    </div>
  );
};
export default PreviousReport;
