'use client';

import { IROAssessmentFormData } from '@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema';
import GlobalSelect from '@/components/globalSelect/GlobalSelect';
import {
  ControlEffectiveness,
  RiskImpact,
  RiskLikelihood,
  RiskVelocity,
} from '@/lib/types/integrated-risk-iro.types';
import { Controller, useFormContext } from 'react-hook-form';

const RiskAssessmentForm = ({ disabled = false }: { disabled?: boolean }) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<IROAssessmentFormData>();

  return (
    <div className="space-y-4 p-2">
      {/* Likelihood */}
      <Controller
        name="assessment.likelihood"
        control={control}
        render={({ field }) => (
          <div>
            <GlobalSelect
              label="Likelihood"
              placeholder="Select likelihood"
              items={[
                { itemName: 'Rare occurrence', value: RiskLikelihood.RARE },
                { itemName: 'Unlikely to occur', value: RiskLikelihood.UNLIKELY },
                { itemName: 'Possible occurrence', value: RiskLikelihood.POSSIBLE },
                { itemName: 'Likely to occur', value: RiskLikelihood.LIKELY },
                { itemName: 'Almost certain to occur', value: RiskLikelihood.ALMOST_CERTAIN },
              ]}
              required
              disabled={disabled}
              {...field}
            />
            {errors.assessment?.likelihood && (
              <p className="text-xs text-danger mt-1">{errors.assessment.likelihood.message}</p>
            )}
          </div>
        )}
      />

      {/* Impact Severity */}
      <Controller
        name="assessment.impactSeverity"
        control={control}
        render={({ field }) => (
          <div>
            <GlobalSelect
              label="Impact Severity"
              placeholder="Select impact severity"
              items={[
                { itemName: 'Insignificant impact', value: RiskImpact.INSIGNIFICANT },
                { itemName: 'Minor impact', value: RiskImpact.MINOR },
                { itemName: 'Moderate impact', value: RiskImpact.MODERATE },
                { itemName: 'Major impact', value: RiskImpact.MAJOR },
                { itemName: 'Catastrophic impact', value: RiskImpact.CATASTROPHIC },
              ]}
              required
              disabled={disabled}
              {...field}
            />
            {errors.assessment?.impactSeverity && (
              <p className="text-xs text-danger mt-1">{errors.assessment.impactSeverity.message}</p>
            )}
          </div>
        )}
      />

      {/* Current Control Effectiveness */}
      <Controller
        name="assessment.controlEffectiveness"
        control={control}
        render={({ field }) => (
          <div>
            <GlobalSelect
              label="Current Control Effectiveness"
              placeholder="Select control effectiveness"
              items={[
                { itemName: '1 - Not Effective', value: ControlEffectiveness.NOT_EFFECTIVE },
                {
                  itemName: '2 - Minimally Effective',
                  value: ControlEffectiveness.MINIMALLY_EFFECTIVE,
                },
                {
                  itemName: '3 - Largely Effective',
                  value: ControlEffectiveness.LARGELY_EFFECTIVE,
                },
                { itemName: '4 - Effective', value: ControlEffectiveness.EFFECTIVE },
              ]}
              disabled={disabled}
              {...field}
            />
            {errors.assessment?.controlEffectiveness && (
              <p className="text-xs text-danger mt-1">
                {errors.assessment.controlEffectiveness.message}
              </p>
            )}
          </div>
        )}
      />

      {/* Risk Velocity */}
      <Controller
        name="assessment.riskVelocity"
        control={control}
        render={({ field }) => (
          <div>
            <GlobalSelect
              label="Risk Velocity"
              placeholder="Slow"
              items={[
                { itemName: 'Slow', value: RiskVelocity.SLOW },
                { itemName: 'Medium', value: RiskVelocity.MODERATE },
                { itemName: 'Fast', value: RiskVelocity.FAST },
                { itemName: 'Immediate', value: RiskVelocity.IMMEDIATE },
              ]}
              disabled={disabled}
              {...field}
            />
            {errors.assessment?.riskVelocity && (
              <p className="text-xs text-danger mt-1">{errors.assessment.riskVelocity.message}</p>
            )}
          </div>
        )}
      />

      {/* Helper text */}
      <div className="text-xs text-muted-foreground mt-0.5 pl-1">
        How quickly can this risk materialize?
      </div>
    </div>
  );
};

export default RiskAssessmentForm;
