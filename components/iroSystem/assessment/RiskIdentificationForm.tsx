'use client';
import { IROAssessmentFormData } from '@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema';
import { Input } from '@/components/common';
import GlobalSelect from '@/components/globalSelect/GlobalSelect';
import { Textarea } from '@/components/ui/textarea';
import Requests from '@/lib/api';
import { RiskCategory } from '@/lib/types/integrated-risk-iro.types';
import { getOwners } from '@/lib/utils/IRO-risk-table';
import { useEffect, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const RiskIdentificationForm = ({ disabled = false }: { disabled?: boolean }) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<IROAssessmentFormData>();
  const [riskOwners, setRiskOwners] = useState<{ itemName: string; value: string }[]>([]);

  useEffect(() => {
    getOwners(setRiskOwners);
  }, []);

  return (
    <div className="space-y-5 p-2">
      {/* Risk ID */}
      <Controller
        name="identification.riskId"
        control={control}
        render={({ field }) => (
          <div>
            <Input
              label="Risk ID"
              type="text"
              {...field}
              readOnly
              disabled={disabled}
              placeholder="Auto-generated"
            />
            <div className="text-xs mt-1">Auto-generated upon creation</div>
          </div>
        )}
      />

      {/* Risk Event */}
      <Controller
        name="identification.riskEvent"
        control={control}
        render={({ field }) => (
          <div>
            <label className="text-base mb-1 block">
              Risk Event / Title <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="w-full border rounded px-3 py-2 text-sm"
              placeholder="e.g., Supply chain disruption from single-source supplier"
              disabled={disabled}
              {...field}
            />
            {errors.identification?.riskEvent && (
              <p className="text-xs text-danger mt-1">{errors.identification.riskEvent.message}</p>
            )}
          </div>
        )}
      />

      {/* Risk Description */}
      <Controller
        name="identification.riskDescription"
        control={control}
        render={({ field }) => (
          <div>
            <label className="block text-base mb-1">
              Risk Description <span className="text-danger">*</span>
            </label>
            <Textarea
              className="w-full border rounded px-3 py-2 min-h-[64px] resize-vertical text-xs"
              placeholder="Describe the risk event, potential consequences, and circumstances under which it could occur"
              disabled={disabled}
              {...field}
            />
            {errors.identification?.riskDescription && (
              <p className="text-xs text-danger mt-1">
                {errors.identification.riskDescription.message}
              </p>
            )}
          </div>
        )}
      />

      {/* Risk Category */}
      <Controller
        name="identification.riskCategory"
        control={control}
        render={({ field }) => (
          <div>
            <GlobalSelect
              label="Select from master categories"
              items={[
                { itemName: 'Operational risks', value: RiskCategory.OPERATIONAL },
                { itemName: 'Strategic risks', value: RiskCategory.STRATEGIC },
                { itemName: 'Financial risks', value: RiskCategory.FINANCIAL },
                { itemName: 'Compliance risks', value: RiskCategory.COMPLIANCE },
                { itemName: 'Reputational risks', value: RiskCategory.REPUTATIONAL },
                { itemName: 'Technological risks', value: RiskCategory.TECHNOLOGICAL },
                {
                  itemName: 'Environmental, Social, and Governance risks',
                  value: RiskCategory.ESG,
                },
              ]}
              required
              disabled={disabled}
              {...field}
            />
            {errors.identification?.riskCategory && (
              <p className="text-xs text-danger mt-1">
                {errors.identification.riskCategory.message}
              </p>
            )}
          </div>
        )}
      />

      {/* Risk Owner */}
      <Controller
        name="identification.riskOwner"
        control={control}
        render={({ field }) => (
          <div>
            <GlobalSelect
              label="Risk Owner"
              placeholder="Search and select risk owner"
              items={riskOwners}
              search
              required
              disabled={disabled}
              {...field}
            />
            {errors.identification?.riskOwner && (
              <p className="text-xs text-danger mt-1">{errors.identification.riskOwner.message}</p>
            )}
          </div>
        )}
      />

      {/* Division / Business Unit */}
      <Controller
        name="identification.division"
        control={control}
        render={({ field }) => (
          <Input
            label="Division / Business Unit"
            type="text"
            placeholder="e.g., Supply Chain Operations"
            disabled={disabled}
            {...field}
          />
        )}
      />

      {/* Date Identified */}
      <Controller
        name="identification.dateIdentified"
        control={control}
        render={({ field }) => (
          <Input label="Date Identified" type="date" disabled={disabled} {...field} />
        )}
      />
    </div>
  );
};

export default RiskIdentificationForm;
