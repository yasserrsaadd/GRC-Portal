'use client'

import { IoIosInformationCircleOutline } from "react-icons/io"
import { Input } from "@/components/common"
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Controller, useFormContext } from "react-hook-form"
import { IROAssessmentFormData } from "@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema"

const RiskIndicatorKriForm = ({ disabled = false }: { disabled?: boolean }) => {
    const { control } = useFormContext<IROAssessmentFormData>();
    
    return (
        <div className="space-y-5 p-2">
            <div className="bg-info-muted/20 rounded-xl flex items-center gap-2 p-2">
                <IoIosInformationCircleOutline size={29} />
                Basic impact context for ERM. Detailed financial/ESG analysis happens in the Double Materiality Assessment module.
            </div>
            
            <Controller
                name="kri.kriDescription"
                control={control}
                render={({ field }) => (
                    <Input
                        label="KRI Description"
                        type="text"
                        placeholder="e.g., Number of late supplier deliveries per month"
                        disabled={disabled}
                        {...field}
                    />
                )}
            />

            <Controller
                name="kri.currentValue"
                control={control}
                render={({ field }) => (
                    <Input
                        label="Current Value"
                        type="text"
                        placeholder="e.g., 15"
                        disabled={disabled}
                        {...field}
                    />
                )}
            />

            <Controller
                name="kri.threshold"
                control={control}
                render={({ field }) => (
                    <Input
                        label="Threshold / Target"
                        type="text"
                        placeholder="e.g., &lt; 5"
                        disabled={disabled}
                        {...field}
                    />
                )}
            />
        </div>
    )
}

export default RiskIndicatorKriForm