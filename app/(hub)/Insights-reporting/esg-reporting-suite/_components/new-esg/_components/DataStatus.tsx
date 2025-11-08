import LastReport from "../../LastReport/Accordion";
import AccordionDemo from '../../MultiStepForm/Accordion';

interface DataStatusProps {
  framework: string;
  reportId?: string;
  isNewReport?: boolean;
}

export default function DataStatus({ framework, reportId, isNewReport }: DataStatusProps) {

  if (isNewReport) {
    // For new reports, use AccordionDemo
    return <AccordionDemo framework={framework} />;
  }

  // For existing reports, use LastReport
  return (
    <LastReport
      previousReportid={reportId}
      framework={framework}
    />
  );
}
