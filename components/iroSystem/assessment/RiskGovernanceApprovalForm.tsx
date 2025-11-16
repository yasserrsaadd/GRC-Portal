'use client';
import { IROAssessmentFormData } from '@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema';
import { Input } from '@/components/common';
import GlobalSelect from '@/components/globalSelect/GlobalSelect';
import { Label } from '@/components/ui/label';
import { RiskStatus } from '@/lib/types/integrated-risk-iro.types';
import { useRef } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { FaFileAlt } from 'react-icons/fa';

const RiskGovernanceApprovalForm = ({ disabled = false }: { disabled?: boolean }) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<IROAssessmentFormData>();

  const file = useRef<HTMLInputElement>(null);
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
        <Label className='text-md '>Attachments</Label>
        <Input type="file" disabled={disabled} className="hidden" ref={file} />
        <div className="flex justify-center items-center w-full border-2 mt-3 border-dashed border-gray-300" onClick={() => file.current?.click()}>
          <div className="flex flex-col justify-center items-center my-7 cursor-pointer">
            <FaFileAlt className="text-3xl text-muted-foreground" />
            <h1 className="text-sm font-semibold mt-2">
              Drag and drop files here or click to upload
            </h1>
            <p className="text-xs text-muted-foreground mt-1">Upload Files</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskGovernanceApprovalForm;
