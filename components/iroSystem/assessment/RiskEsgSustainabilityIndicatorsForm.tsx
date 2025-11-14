'use client'
import { IoIosInformationCircleOutline } from "react-icons/io"
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Textarea } from "@/components/ui/textarea"
import { Controller, useFormContext } from "react-hook-form"
import { IROAssessmentFormData } from "@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema"
import { EsgDimension } from "@/lib/types/integrated-risk-iro.types"

const RiskEsgSustainabilityIndicatorsForm = ({ disabled = false }: { disabled?: boolean }) => {
    const { control } = useFormContext<IROAssessmentFormData>();
    
    return (
        <div className="space-y-5 p-2">
            <div className="bg-success/20 rounded-xl flex items-center gap-2 p-2">
                <IoIosInformationCircleOutline className="text-success" size={29} />
                Basic ESG flags for risk managers. Detailed CSRD/ESRS analysis happens in Double Materiality Assessment.
            </div>

            <Controller
                name="esgSustainability.esgDimension"
                control={control}
                render={({ field }) => (
                    <GlobalSelect
                        label="ESG Dimension"
                        placeholder="Select dimension"
                        items={[
                            { itemName: "Environmental factors", value: EsgDimension.ENVIRONMENTAL },
                            { itemName: "Social factors", value: EsgDimension.SOCIAL },
                            { itemName: "Governance factors", value: EsgDimension.GOVERNANCE },
                        ]}
                        disabled={disabled}
                        {...field}
                    />
                )}
            />

            <Controller
                name="esgSustainability.sustainabilityImpactNotes"
                control={control}
                render={({ field }) => (
                    <div>
                        <label className="block text-base mb-1">
                            Sustainability Impact Notes
                        </label>
                        <Textarea
                            className="w-full border rounded px-3 py-2 min-h-[64px] resize-vertical text-xs"
                            placeholder="Brief notes on sustainability/ESG implications"
                            disabled={disabled}
                            {...field}
                        />
                    </div>
                )}
            />
        </div>
    )
}

export default RiskEsgSustainabilityIndicatorsForm