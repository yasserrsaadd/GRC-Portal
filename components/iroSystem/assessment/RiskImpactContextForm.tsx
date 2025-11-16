'use client'
import { IoIosInformationCircleOutline } from 'react-icons/io'
import { Input } from '@/components/common'
import { Textarea } from '@/components/ui/textarea'
import { Controller, useFormContext } from 'react-hook-form'
import { IROAssessmentFormData } from '@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema'

const RiskImpactContextForm = ({ disabled = false }: { disabled?: boolean }) => {
    const { control } = useFormContext<IROAssessmentFormData>();
    
    return (
        <div className="space-y-5 p-2">
            <div className="bg-info-muted/20 rounded-xl flex items-center gap-2 p-2">
                <IoIosInformationCircleOutline size={29} />
                Basic impact context for ERM. Detailed financial/ESG analysis happens in the Double Materiality Assessment module.
            </div>
            
            {/* Financial Impact Estimate */}
            <Controller
                name="impactContext.financialImpact"
                control={control}
                render={({ field }) => (
                    <Input
                        label="Financial Impact Estimate"
                        type="text"
                        placeholder="e.g., $500K - $2M"
                        disabled={disabled}
                        {...field}
                    />
                )}
            />

            <Controller
                name="impactContext.strategicObjective"
                control={control}
                render={({ field }) => (
                    <Input
                        label="Strategic Objective Impacted"
                        type="text"
                        placeholder="e.g., Revenue Growth, Customer Satisfaction"
                        disabled={disabled}
                        {...field}
                    />
                )}
            />

            {/* Operational Impact */}
            <Controller
                name="impactContext.operationalImpact"
                control={control}
                render={({ field }) => (
                    <div>
                        <label className="block text-base mb-1">
                            Operational Impact
                        </label>
                        <Textarea
                            className="w-full border rounded px-3 py-2 min-h-[64px] resize-vertical text-xs"
                            placeholder="Describe operational impact and consequences"
                            disabled={disabled}
                            {...field}
                        />
                    </div>
                )}
            />

            {/* Stakeholder Impact */}
            <Controller
                name="impactContext.stakeholderImpact"
                control={control}
                render={({ field }) => (
                    <div>
                        <label className="block text-base mb-1">
                            Stakeholder Impact
                        </label>
                        <Textarea
                            className="w-full border rounded px-3 py-2 min-h-[48px] text-sm resize-vertical"
                            placeholder="Who is affected? (e.g., Customers, Investors, Employees)"
                            disabled={disabled}
                            {...field}
                        />
                    </div>
                )}
            />
        </div>
    )
}

export default RiskImpactContextForm