'use client'
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Textarea } from "@/components/ui/textarea"
import { Controller, useFormContext } from "react-hook-form"
import { IROAssessmentFormData } from "@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema"

const RiskRootCauseForm = ({ disabled = false }: { disabled?: boolean }) => {
    const { control } = useFormContext<IROAssessmentFormData>();
    
    return (
        <div className="space-y-5 p-2">
            <Controller
                name="rootCause.rootCauseCategory"
                control={control}
                render={({ field }) => (
                    <GlobalSelect
                        label="Root Cause Category"
                        placeholder="Select category"
                        items={[
                            { itemName: 'Process / System Failure', value: 'Process / System Failure' },
                            { itemName: 'People / Skills', value: 'People / Skills' },
                            { itemName: 'External Events', value: 'External Events' },
                            { itemName: 'Technology Failure', value: 'Technology Failure' },
                            { itemName: 'Governance / Compliance', value: 'Governance / Compliance' },
                            { itemName: 'Other', value: 'Other' },
                        ]}
                        disabled={disabled}
                        {...field}
                    />
                )}
            />

            <Controller
                name="rootCause.rootCauseDescription"
                control={control}
                render={({ field }) => (
                    <div>
                        <label className="block text-base mb-1 font-semibold">
                            Root Cause Description
                        </label>
                        <Textarea
                            className="w-full border rounded px-3 py-2 min-h-[54px] resize-vertical text-xs"
                            placeholder="Explain the underlying cause(s) of this risk"
                            disabled={disabled}
                            {...field}
                        />
                    </div>
                )}
            />

            <Controller
                name="rootCause.supportingEvidence"
                control={control}
                render={({ field }) => (
                    <div>
                        <label className="block text-base mb-1 font-semibold">
                            Supporting Evidence / Documentation
                        </label>
                        <Textarea
                            className="w-full border rounded px-3 py-2 min-h-[54px] resize-vertical text-xs"
                            placeholder="Reference any evidence, documentation, or sources that support this risk assessment"
                            disabled={disabled}
                            {...field}
                        />
                    </div>
                )}
            />
        </div>
    )
}

export default RiskRootCauseForm