'use client'
import { Input } from "@/components/common"
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Controller, useFormContext } from "react-hook-form"
import { IROAssessmentFormData } from "@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema"

const RiskGovernanceApprovalForm = ({ disabled = false }: { disabled?: boolean }) => {
  const { control } = useFormContext<IROAssessmentFormData>();
  
  return (
    <div className="space-y-5 p-2">
      {/* Status dropdown */}
      <Controller
        name="governance.status"
        control={control}
        render={({ field }) => (
          <GlobalSelect
            label="Status"
            items={[
              { itemName: "Draft", value: "Draft" },
              { itemName: "Under Review", value: "Under Review" },
              { itemName: "Approved", value: "Approved" },
              { itemName: "Rejected", value: "Rejected" }
            ]}
            disabled={disabled}
            {...field}
          />
        )}
      />

      {/* Version Number - read-only */}
      <Controller
        name="governance.versionNumber"
        control={control}
        render={({ field }) => (
          <Input
            label="Version Number"
            type="text"
            readOnly
            disabled={disabled}
            placeholder="Auto-generated"
            {...field}
          />
        )}
      />

      {/* Prepared By - read-only, auto-filled */}
      <Controller
        name="governance.preparedBy"
        control={control}
        render={({ field }) => (
          <Input
            label="Prepared By"
            type="text"
            readOnly
            disabled={disabled}
            placeholder="Current User (Auto-filled)"
            {...field}
          />
        )}
      />

      {/* Preparation Date */}
      <Controller
        name="governance.preparationDate"
        control={control}
        render={({ field }) => (
          <Input
            label="Preparation Date"
            type="date"
            disabled={disabled}
            {...field}
          />
        )}
      />

      {/* Reviewer / Validator */}
      <Controller
        name="governance.reviewer"
        control={control}
        render={({ field }) => (
          <GlobalSelect
            label="Reviewer / Validator"
            placeholder="Select reviewer"
            items={[
              { itemName: 'John Doe', value: 'john.doe' },
              { itemName: 'Jane Smith', value: 'jane.smith' },
              { itemName: 'Alice Brown', value: 'alice.brown' }
            ]}
            disabled={disabled}
            {...field}
          />
        )}
      />

      {/* Review Date */}
      <Controller
        name="governance.reviewDate"
        control={control}
        render={({ field }) => (
          <Input
            label="Review Date"
            type="date"
            disabled={disabled}
            {...field}
          />
        )}
      />
    </div>
  )
}

export default RiskGovernanceApprovalForm