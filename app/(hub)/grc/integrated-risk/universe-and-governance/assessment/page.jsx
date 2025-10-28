'use client';

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent
} from "@/components/ui/dialog";
import { useState } from "react";
import { RxQuestionMarkCircled } from "react-icons/rx";
import AssessmentMartrixChart from "./_components/AssessmentMartrixChart";
import RiskCalculation from "./_components/RiskCalculation";

export default function AssessmentMatrix() {
  const [opened, setOpened] = useState(false);

  return (
    <div>
      <div className="flex justify-end">
        <Button
          className="text-[#07838F] underline font-semibold"
          onClick={() => setOpened(true)}
        >
          <RxQuestionMarkCircled /> How is risk calculated?
        </Button>
      </div>
      <Dialog open={opened} onOpenChange={setOpened}>
        <DialogContent className="!max-w-[95vw] w-full !max-h-[95vh] overflow-y-auto bg-white dark:bg-[#3d3d3d] p-6">
          <RiskCalculation />
        </DialogContent>
      </Dialog>

      <div className="flex justify-center px-10  py-10 rounded-lg shadow-lg">
        <div className="w-[80%]">
          <AssessmentMartrixChart />
        </div>
      </div>
    </div>
  );
}
