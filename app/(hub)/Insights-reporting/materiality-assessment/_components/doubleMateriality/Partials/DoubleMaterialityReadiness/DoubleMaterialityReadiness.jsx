"use client"

import { GoShare } from "react-icons/go";
import { Button } from "@/components/ui/button";
import GuideModalButton from "../../../GuideModalButton";
import MaterialityReadinessTable from "./Partials/MaterialityReadinessTable";
import ReadinessGuide from "./ReadinessGuide";

export default function DoubleMaterialityReadiness() {
  return (
    <div className="w-full">
      <div className="w-full justify-between flex items-center py-5 px-3">
        <GuideModalButton buttonText="Readiness Guide">
          <ReadinessGuide />
        </GuideModalButton>
      </div>
      <div className="items-center justify-between w-full p-5 bg-white dark:bg-[#1E1E1E] rounded-lg shadow-md sm:flex">
        <div>
          <h1 className="text-lg font-bold text-black dark:text-white">
            Double Materiality Readiness
          </h1>
          <p className="font-normal text-sm text-[#667085]">
            A descriptive body text comes here
          </p>
        </div>
        <div className="mt-5 sm:mt-0 gap-5">
          <Button
            className="duration-200 ease-out bg-transparent border-2 rounded-lg text-[#29919B] border-secondary-300 hover:-translate-y-2 hover:bg-secondary-400 hover:bg-transparent hover:text-[#29919B] outline-none focus:outline-none"
          >
            <GoShare className="me-2" />
            Export
          </Button>
        </div>
      </div>
      <div className="max-w-full">
        <MaterialityReadinessTable />
      </div>
    </div>
  );
}
