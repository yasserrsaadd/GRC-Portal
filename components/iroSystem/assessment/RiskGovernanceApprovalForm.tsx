'use client';
import { IROAssessmentFormData } from '@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema';
import { useRiskStore } from '@/app/(hub)/grc/integrated-risk/iro-assessment/store';
import { Input } from '@/components/common';
import FileDropzone from '@/components/dragDrop/drag-drop-component';
import GlobalSelect from '@/components/globalSelect/GlobalSelect';
import { RiskStatus } from '@/lib/types/integrated-risk-iro.types';
import { useRef } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const RiskGovernanceApprovalForm = ({ disabled = false }: { disabled?: boolean }) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<IROAssessmentFormData>();
  const { setAttachments } = useRiskStore();

  const handleFilesSelected = (selectedFiles: File[]) => {
    setAttachments(selectedFiles);
  }
  return (
    <div className="space-y-5 p-2">
      {/* Status dropdown */}
      <Controller
        name="governance.status"
        control={control}
        render={({ field }) => (
          <div>
            <GlobalSelect
              label="Status"
              items={[
                { itemName: 'Draft state', value: RiskStatus.DRAFT },
                { itemName: 'Submitted for review', value: RiskStatus.SUBMITTED },
                { itemName: 'Currently under review', value: RiskStatus.UNDER_REVIEW },
                { itemName: 'Approved', value: RiskStatus.APPROVED },
                { itemName: 'Rejected', value: RiskStatus.REJECTED },
                { itemName: 'Archived', value: RiskStatus.ARCHIVED },
              ]}
              disabled={disabled}
              {...field}
            />
            {errors.governance?.status && (
              <p className="text-xs text-danger mt-1">{errors.governance.status.message}</p>
            )}
          </div>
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
          <Input label="Preparation Date" type="date" disabled={disabled} {...field} />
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
              { itemName: 'Alice Brown', value: 'alice.brown' },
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
          <Input label="Review Date" type="date" disabled={disabled} {...field} />
        )}
      />

      {/* {file upload} */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Upload Documents</h2>
        <FileDropzone
          onFilesSelected={handleFilesSelected}
          accept=".pdf,.docx,.txt"
          multiple={true}
        />
      </div>
    </div>
  );
};

export default RiskGovernanceApprovalForm;
