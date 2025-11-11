'use client'
import { Input } from "@/components/common"
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Textarea } from "@/components/ui/textarea"
import { Controller, useFormContext } from "react-hook-form"
import { IROAssessmentFormData } from "@/app/(hub)/grc/integrated-risk/iro-assessment/_components/riskFormSchema"

const RiskIdentificationForm = ({ disabled = false }: { disabled?: boolean }) => {
    const { control, formState: { errors } } = useFormContext<IROAssessmentFormData>();
    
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
                        <Input
                            label="Risk Event / Title"
                            type="text"
                            placeholder="e.g., Supply chain disruption from single-source supplier"
                            required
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
                            Risk Description
                        </label>
                        <Textarea
                            className="w-full border rounded px-3 py-2 min-h-[64px] resize-vertical text-xs"
                            placeholder="Describe the risk event, potential consequences, and circumstances under which it could occur"
                            required
                            disabled={disabled}
                            {...field}
                        />
                        {errors.identification?.riskDescription && (
                            <p className="text-xs text-danger mt-1">{errors.identification.riskDescription.message}</p>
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
                                { itemName: 'Operational Risk', value: 'Operational Risk' },
                                { itemName: 'Compliance Risk', value: 'Compliance Risk' },
                                { itemName: 'Strategic Risk', value: 'Strategic Risk' },
                                { itemName: 'Financial Risk', value: 'Financial Risk' }
                            ]}
                            disabled={disabled}
                            {...field}
                        />
                        {errors.identification?.riskCategory && (
                            <p className="text-xs text-danger mt-1">{errors.identification.riskCategory.message}</p>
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
                            items={[
                                { itemName: 'Sarah Johnson', value: 'Sarah Johnson' },
                                { itemName: 'Mohamed Ali', value: 'Mohamed Ali' },
                                { itemName: 'Jane Doe', value: 'Jane Doe' },
                            ]}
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
                    <Input
                        label="Date Identified"
                        type="date"
                        disabled={disabled}
                        {...field}
                    />
                )}
            />
        </div>
    )
}

export default RiskIdentificationForm