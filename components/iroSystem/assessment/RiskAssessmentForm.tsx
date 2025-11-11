'use client'

import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Controller, useFormContext } from "react-hook-form"
import { IROAssessmentFormData } from "@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema"

const RiskAssessmentForm = ({ disabled = false }: { disabled?: boolean }) => {
  const { control, formState: { errors } } = useFormContext<IROAssessmentFormData>();
  
  return (
      <div className="space-y-4 p-2">

        {/* Likelihood */}
        <Controller
          name="assessment.likelihood"
          control={control}
          render={({ field }) => (
            <div>
              <GlobalSelect
                required
                label="Likelihood"
                placeholder="Select likelihood"
                items={[
                  { itemName: '1 - Rare (0-10%)', value: '1' },
                  { itemName: '2 - Unlikely (11-30%)', value: '2' },
                  { itemName: '3 - Possible (30-60%)', value: '3' },
                  { itemName: '4 - Likely (61-90%)', value: '4' },
                  { itemName: '5 - Almost Certain (91-100%)', value: '5' }
                ]}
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
                required
                label="Impact Severity"
                placeholder="Select severity"
                items={[
                  { itemName: '1 - Minor (<$100K)', value: '1' },
                  { itemName: '2 - Moderate ($100K-$1M)', value: '2' },
                  { itemName: '3 - Major ($1M-$10M)', value: '3' },
                  { itemName: '4 - Severe ($10M-$50M)', value: '4' },
                  { itemName: '5 - Catastrophic (>$50M)', value: '5' }
                ]}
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
            <GlobalSelect
              label="Current Control Effectiveness"
              placeholder="Select control effectiveness"
              items={[
                { itemName: '1 - Not Effective', value: '1' },
                { itemName: '2 - Partially Effective', value: '2' },
                { itemName: '3 - Fully Effective', value: '3' }
              ]}
              disabled={disabled}
              {...field}
            />
          )}
        />

        {/* Risk Velocity */}
        <Controller
          name="assessment.riskVelocity"
          control={control}
          render={({ field }) => (
            <GlobalSelect
              label="Risk Velocity"
              placeholder="Slow (Months to materialize)"
              items={[
                { itemName: 'Slow (Months to materialize)', value: 'slow' },
                { itemName: 'Medium (Weeks)', value: 'medium' },
                { itemName: 'Fast (Hours/Days)', value: 'fast' }
              ]}
              disabled={disabled}
              {...field}
            />
          )}
        />

        {/* Helper text */}
        <div className="text-xs text-muted-foreground mt-0.5 pl-1">
          How quickly can this risk materialize?
        </div>
      </div>
  )
}

export default RiskAssessmentForm