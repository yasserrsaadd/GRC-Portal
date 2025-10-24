'use client'
import { Input } from "@/components/common"
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Textarea } from "@/components/ui/textarea"

const RiskIdentificationForm = () => {
    return (
        <div>
            <div className="space-y-5 p-2">
                {/* Risk ID */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <Input
                            label="Risk ID"
                            type="text"
                            value="IRO-2025-001"
                            readOnly
                            onChange={() => {}} // No-op since readOnly, required for uniformity
                        />
                        <div className="text-xxs text-gray-400 mt-1">Auto-generated upon creation</div>
                    </div>
                    <Input
                        label="Risk Event / Title"
                        type="text"
                        placeholder="e.g., Supply chain disruption from single-source supplier"
                        required
                        onChange={() => {}}
                    />
                </div>

                {/* Risk Description */}
                <div>
                    <label className="block text-base mb-1">
                        Risk Description
                    </label>
                    <Textarea
                        className="w-full border rounded px-3 py-2 min-h-[64px] resize-vertical text-xs"
                        placeholder="Describe the risk event, potential consequences, and circumstances under which it could occur"
                        required
                        onChange={() => {}}
                    />
                </div>

                {/* Risk Category */}


                <div className="grid grid-cols-2 gap-3">
                    <GlobalSelect
                        label="Select from master categories"
                        items={[
                            { itemName: 'Operational Risk', value: 'Operational Risk' },
                            { itemName: 'Compliance Risk', value: 'Compliance Risk' },
                            { itemName: 'Strategic Risk', value: 'Strategic Risk' },
                            { itemName: 'Financial Risk', value: 'Financial Risk' }
                        ]}
                        onChange={() => {}}
                    />
                    <Input
                        label="Risk Owner"
                        type="text"
                        placeholder="Search and select risk owner"
                        required
                        onChange={() => {}}
                    />

                    {/* Division / Business Unit */}
                    <Input
                        label="Division / Business Unit"
                        type="text"
                        placeholder="e.g., Supply Chain Operations"
                        onChange={() => {}}
                    />

                    {/* Date Identified */}
                    <Input
                        label="Date Identified"
                        type="date"
                        value="15/01/2025"
                        onChange={() => {}}
                    />
                </div>
                {/* Risk Owner */}
            </div>
        </div>
    )
}

export default RiskIdentificationForm