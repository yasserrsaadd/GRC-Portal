import AccordionDemo from "./LastReport/Accordion";
import { useLocation } from "react-router-dom";

const PreviousReport = () => {
  const location = useLocation();
  const { previousReportid, framework, status } = location.state || {};

  if (!previousReportid) {
    console.warn("No report ID found in state, redirecting to home...");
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
          status={status}
        />
      </div>
  );
};
export default PreviousReport;
