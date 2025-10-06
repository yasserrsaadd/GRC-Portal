import { Button } from "@/components/common";
import { ANALYSIS_CARDS } from "@/data/DueDiligence";
import { FaPlus } from "react-icons/fa";
import AnalysisCard from "./AnalysisCard";

function ValCreationAnalysis() {
  return (
    <>
      <div className="mt-5 bg-white dark:bg-[#282828] rounded-xl p-5 border">
        <div className="flex flex-col gap-5 sm:flex-row items-center justify-between">
          <div className="text-center sm:text-start">
            <h2 className="font-bold text-2xl text-[#272727] dark:text-white">
              AI Value Creation Analysis
            </h2>
            <p className="text-[#8D8D8D] font-semibold">
              Upload documents for AI-powered value opportunity identification
            </p>
          </div>

          <Button variant='PRIMARY' className='flex gap-2 items-center'>
            <FaPlus size={13} /> New Screening
          </Button>
        </div>

        <div className="mt-5">
          {ANALYSIS_CARDS.map((card) => (
            <AnalysisCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </>
  );
}

export default ValCreationAnalysis;
