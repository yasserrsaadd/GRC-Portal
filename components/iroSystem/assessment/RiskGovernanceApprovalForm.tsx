'use client'
import { Input } from "@/components/common"
import GlobalSelect from "@/components/globalSelect/GlobalSelect"

const RiskGovernanceApprovalForm = () => {
  return (
    <div>
    <div className="space-y-5 p-2">
      {/* Status dropdown (disabled, showing "Draft") */}
      <GlobalSelect
        label="Status"
        items={[
          { itemName: "Draft", value: "Draft" },
          { itemName: "Under Review", value: "Under Review" },
          { itemName: "Approved", value: "Approved" },
          { itemName: "Rejected", value: "Rejected" }
        ]}
        value="Draft"
        onChange={() => {}} // no-op for uniformity
      />

      {/* Version Number - read-only */}
      <Input
        label="Version Number"
        type="text"
        value="1.0"
        readOnly
        onChange={() => {}} // no-op for uniformity
      />

      {/* Prepared By - read-only, auto-filled */}
      <Input
        label="Prepared By"
        type="text"
        value="Current User (Auto-filled)"
        readOnly
        onChange={() => {}}
      />

      {/* Preparation Date - read-only, calendar icon */}
      <Input
        label="Preparation Date"
        type="date"
        value="15/01/2025"
        className="opacity-90"
        onChange={() => {}}
      />

      {/* Reviewer / Validator */}
      <GlobalSelect
        label="Reviewer / Validator"
        placeholder="Select reviewer"
        items={[
          { itemName: 'John Doe', value: 'john.doe' },
          { itemName: 'Jane Smith', value: 'jane.smith' },
          { itemName: 'Alice Brown', value: 'alice.brown' }
        ]}
        onChange={() => {}}
      />

      {/* Review Date - read-only, calendar icon */}
      <Input
        label="Review Date"
        type="date"
        value="15/01/2025"
        onChange={() => {}}
      />
    </div>
    </div>
  )
}

export default RiskGovernanceApprovalForm