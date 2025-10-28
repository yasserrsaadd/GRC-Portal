'use client'
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Textarea } from "@/components/ui/textarea"

const RiskRootCauseForm = () => {
    return (
        <div className="space-y-5 p-2">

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
                onChange={() => { }}
            />

            <div>
                <label className="block text-base mb-1 font-semibold">
                    Root Cause Description
                </label>
                <Textarea
                    className="w-full border rounded px-3 py-2 min-h-[54px] resize-vertical text-xs"
                    placeholder="Explain the underlying cause(s) of this risk"
                    onChange={() => { }}
                />
            </div>

            <div>
                <label className="block text-base mb-1 font-semibold">
                    Supporting Evidence / Documentation
                </label>
                <Textarea
                    className="w-full border rounded px-3 py-2 min-h-[54px] resize-vertical text-xs"
                    placeholder="Reference any evidence, documentation, or sources that support this risk assessment"
                    onChange={() => { }}
                />
            </div>
        </div>
    )
}

export default RiskRootCauseForm