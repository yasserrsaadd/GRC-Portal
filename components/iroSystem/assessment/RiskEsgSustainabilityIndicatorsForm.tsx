'use client'
import { IoIosInformationCircleOutline } from "react-icons/io"
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { Textarea } from "@/components/ui/textarea"

const RiskEsgSustainabilityIndicatorsForm = () => {
    return (
        <div className="space-y-5 p-2">
            <div className="bg-success/20 rounded-xl flex items-center gap-2 p-2">
                <IoIosInformationCircleOutline className="text-success" size={29} />
                Basic ESG flags for risk managers. Detailed CSRD/ESRS analysis happens in Double Materiality Assessment.

            </div>
            {/* Financial Impact Estimate */}


            <GlobalSelect
                label="ESG Dimension"
                placeholder="Select dimension"
                items={[
                    { itemName: "Environmental", value: "Environmental" },
                    { itemName: "Social", value: "Social" },
                    { itemName: "Governance", value: "Governance" },
                ]}
                onChange={() => {}}
            />

            <GlobalSelect
                label="ESG Sub-category"
                placeholder="Select sub-category"
                items={[
                    { itemName: "Climate Change", value: "Climate Change" },
                    { itemName: "Resource Use", value: "Resource Use" },
                    { itemName: "Labor Practices", value: "Labor Practices" },
                    { itemName: "Business Ethics", value: "Business Ethics" },
                    // Add more sub-categories as appropriate
                ]}
                onChange={() => {}}
            />

            <GlobalSelect
                label="Value Chain Position"
                placeholder="Select position"
                items={[
                    { itemName: "Upstream", value: "Upstream" },
                    { itemName: "Midstream", value: "Midstream" },
                    { itemName: "Downstream", value: "Downstream" },
                    { itemName: "Corporate", value: "Corporate" },
                ]}
                onChange={() => {}}
            />

            <div>
                <label className="block text-base mb-1">
                    Sustainability Impact Notes
                </label>
                <Textarea
                    className="w-full border rounded px-3 py-2 min-h-[64px] resize-vertical text-xs"
                    placeholder="Brief notes on sustainability/ESG implications"
                    required={false}
                    onChange={() => {}}
                />
            </div>
        </div>
    )
}

export default RiskEsgSustainabilityIndicatorsForm