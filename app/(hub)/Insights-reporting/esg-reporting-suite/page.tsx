'use client';

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const ESGReportingSuite = () => {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center space-y-6 mt-10">
      <h1 className="text-3xl font-bold">ESG Reporting Suite</h1>
      <div className="flex space-x-4">
        <Button variant="default" size="lg" onClick={() => {
          router.push('/Insights-reporting/esg-reporting-suite/new-esg');
        }}>
          Launch ESG Reporting Suite
        </Button>
        <Button variant="secondary" size="lg" onClick={() => {
          router.push('/Insights-reporting/esg-reporting-suite/old');
        }}>
          View Previous Reports
        </Button>
      </div>
    </div>
  );
};
export default ESGReportingSuite;