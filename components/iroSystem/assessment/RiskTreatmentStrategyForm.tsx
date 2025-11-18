'use client'
import { IROAssessmentFormData } from "@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema"
import { Input } from "@/components/common"
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Textarea } from "@/components/ui/textarea"
import { RiskTreatmentStrategy } from "@/lib/types/integrated-risk-iro.types"
import { Controller, useFormContext } from "react-hook-form"

const RiskTreatmentStrategyForm = ({ disabled = false }: { disabled?: boolean }) => {
    const { control, formState: { errors } } = useFormContext<IROAssessmentFormData>();
    
    return (
        <div className="p-2 space-y-4">
            {/* Risk Response Strategy */}
            <Controller
                name="treatment.responseStrategy"
                control={control}
                render={({ field }) => (
                    <div>
                        <GlobalSelect
                            label="Risk Response Strategy"
                            required
                            placeholder="Select treatment strategy"
                            items={[
                                { value: RiskTreatmentStrategy.ACCEPT, itemName: "Accept" },
                                { value: RiskTreatmentStrategy.AVOID, itemName: "Avoid" },
                                { value: RiskTreatmentStrategy.MITIGATE, itemName: "Mitigate" },
                                { value: RiskTreatmentStrategy.TRANSFER, itemName: "Transfer" },
                            ]}
                            disabled={disabled}
                            {...field}
                        />
                        {errors.treatment?.responseStrategy && (
                            <p className="text-xs text-danger mt-1">{errors.treatment.responseStrategy.message}</p>
                        )}
                    </div>
                )}
            />

            {/* Target Residual Risk Score */}
            <Controller
                name="treatment.targetResidualRisk"
                control={control}
                render={({ field }) => (
                    <div>
                        <GlobalSelect
                            label="Target Residual Risk Score"
                            items={[
                                { value: "1", itemName: "1" },
                                { value: "2", itemName: "2" },
                                { value: "3", itemName: "3" },
                                { value: "4", itemName: "4" },
                                { value: "5", itemName: "5" },
                                { value: "6", itemName: "6" },
                                { value: "8", itemName: "8" },
                                { value: "9", itemName: "9" },
                                { value: "10", itemName: "10" },
                                { value: "12", itemName: "12" },
                                { value: "15", itemName: "15" },
                                { value: "16", itemName: "16" },
                                { value: "20", itemName: "20" },
                                { value: "25", itemName: "25" },
                            ]}
                            placeholder="e.g. 6"
                            required={false}
                            disabled={disabled}
                            {...field}
                        />
                        <div className="text-xs text-muted-foreground mt-1 pl-1">
                            What risk level are we aiming to achieve?
                        </div>
                    </div>
                )}
            />

            {/* Treatment Justification */}
            <Controller
                name="treatment.treatmentJustification"
                control={control}
                render={({ field }) => (
                    <div className="mb-3">
                        <label className="block text-base mb-1">
                            Treatment Justification
                        </label>
                        <Textarea
                            className="w-full border rounded px-3 py-2 min-h-[64px] resize-vertical text-xs"
                            placeholder="Describe the risk event, potential consequences, and circumstances under which it could occur"
                            disabled={disabled}
                            {...field}
                        />
                    </div>
                )}
            />

            {/* Next Review Date */}
            <Controller
                name="treatment.nextReviewDate"
                control={control}
                render={({ field }) => (
                    <Input
                        label="Next Review Date"
                        type="date"
                        disabled={disabled}
                        {...field}
                    />
                )}
            />
        </div>
    )
}

export default RiskTreatmentStrategyForm