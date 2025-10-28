'use client'

import { Input } from "@/components/common"
import GlobalSelect from "@/components/globalSelect/GlobalSelect"
import { IoIosInformationCircleOutline } from "react-icons/io"

const RiskIndicatorKriForm = () => {
    return (
        <div className="space-y-5 p-2">
            <div className="bg-info-muted/20 rounded-xl flex items-center gap-2 p-2">
                <IoIosInformationCircleOutline size={29} />
                Basic impact context for ERM. Detailed financial/ESG analysis happens in the Double Materiality Assessment module.

            </div>
            {/* Financial Impact Estimate */}
            <Input
                label="KRI Description"
                type="text"
                placeholder="e.g., Number of late supplier deliveries per month"
                onChange={() => {}}
            />

            <Input
                label="Current Value"
                type="text"
                placeholder="e.g., 15"
                onChange={() => {}}
            />

            <Input
                label="Threshold / Target"
                type="text"
                placeholder="e.g., &lt; 5"
                onChange={() => {}}
            />

            <GlobalSelect
                label="Alert Level"
                placeholder="Select alert level"
                items={[
                    {
                        itemName: (
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
                                <span className="text-xs text-muted-foreground">Green - Within target</span>
                            </div>
                        ),
                        value: "green"
                    },
                    {
                        itemName: (
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block" />
                                <span className="text-xs text-muted-foreground">Yellow - At risk</span>
                            </div>
                        ),
                        value: "yellow"
                    },
                    {
                        itemName: (
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                                <span className="text-xs text-muted-foreground">Red - Outside threshold</span>
                            </div>
                        ),
                        value: "red"
                    },
                ]}
                onChange={() => {}}
            />

        </div>
    )
}

export default RiskIndicatorKriForm