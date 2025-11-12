'use client'
import { Input } from "@/components/common"
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Textarea } from "@/components/ui/textarea"

const RiskTreatmentStrategyForm = () => {
    return (
        <div className="p-2 space-y-4">
            {/* Risk Response Strategy */}
            <GlobalSelect
                label="Risk Response Strategy"
                required
                placeholder="Select treatment strategy"
                items={[
                    { value: "accept", itemName: "Accept" },
                    { value: "avoid", itemName: "Avoid" },
                    { value: "reduce", itemName: "Reduce" },
                    { value: "transfer", itemName: "Transfer" },
                ]}
                onChange={() => { }}
            />

            {/* Target Residual Risk Score */}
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
                        { value: "7", itemName: "7" },
                        { value: "8", itemName: "8" },
                        { value: "9", itemName: "9" },
                        { value: "10", itemName: "10" },
                        { value: "15", itemName: "15" },
                        { value: "25", itemName: "25" },
                    ]}
                    placeholder="e.g. 6"
                    onChange={() => { }}
                    required={false}
                />
                <div className="text-xs text-muted-foreground mt-1 pl-1">
                    What risk level are we aiming to achieve?
                </div>

            </div>

            {/* Treatment Justification */}
            <div className="mb-3">
                <label className="block text-base mb-1">
                    Treatment Justification
                </label>
                <Textarea
                    className="w-full border rounded px-3 py-2 min-h-[64px] resize-vertical text-xs"
                    placeholder="Describe the risk event, potential consequences, and circumstances under which it could occur"
                    required
                    onChange={() => { }}
                />
            </div>

            {/* Next Review Date */}
            <Input
                label="Date Identified"
                type="date"
                value="15/01/2025"
                onChange={() => { }}
            />
        </div>
    )
}

export default RiskTreatmentStrategyForm