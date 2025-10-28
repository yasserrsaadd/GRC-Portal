import { Button } from "@/components/common"
import { FaCircleCheck } from "react-icons/fa6"
import { MdAttachment } from "react-icons/md"

const RiskSystemRelationships = () => {
  return (
    <div className="border-2 border-primary p-2 rounded-xl bg-primary/10">
        <div className="flex items-center gap-2 text-lg text-primary font-semibold">
            <MdAttachment size={22} />
            System Relationships
        </div>

    {/* Relationships list */}
    <div className="p-2 space-y-4">
      {/* 1. Mitigation Strategies */}
      <div className="flex items-start gap-2">
        <FaCircleCheck className="text-primary mt-1" />
        <div>
          <span className="font-semibold text-text">Mitigation Strategies:</span>{" "}
          Link controls to this risk in the Controls module
        </div>
      </div>
      {/* 2. Audit Findings */}
      <div className="flex items-start gap-2">
        <FaCircleCheck className="text-primary mt-1" />
        <div>
          <span className="font-semibold text-text">Audit Findings:</span>{" "}
          CAPA records will automatically link back to this risk
        </div>
      </div>
      {/* 3. Double Materiality */}
      <div className="flex items-start gap-2">
        <FaCircleCheck className="text-primary mt-1" />
        <div>
          <span className="font-semibold text-text">Double Materiality:</span>{" "}
          This data feeds the materiality assessment module
        </div>
      </div>
      {/* 4. Audit Planning */}
      <div className="flex items-start gap-2">
        <FaCircleCheck className="text-primary mt-1" />
        <div>
          <span className="font-semibold text-text">Audit Planning:</span>{" "}
          Risk score determines audit priority in Audit Universe
        </div>
      </div>

      {/* Manage Controls Button */}
      <Button
        className="flex items-center gap-2 bg-primary/80 hover:bg-primary px-4 py-2 mt-2 rounded-md text-white text-[15px] font-semibold focus:outline-none transition"
      >
        <MdAttachment className="w-5 h-5" />
        Manage Linked Controls
      </Button>
    </div>
    </div>
  )
}

export default RiskSystemRelationships