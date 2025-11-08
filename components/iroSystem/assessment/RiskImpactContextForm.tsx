'use client'
import { IoIosInformationCircleOutline } from 'react-icons/io'
import { Input } from '@/components/common'
import { Textarea } from '@/components/ui/textarea'

const RiskImpactContextForm = () => {
    return (
            <div className="space-y-5 p-2">
                <div className="bg-info-muted/20 rounded-xl flex items-center gap-2 p-2">
              <IoIosInformationCircleOutline size={29} />
              Basic impact context for ERM. Detailed financial/ESG analysis happens in the Double Materiality Assessment module.

                </div>
                {/* Financial Impact Estimate */}
                <Input
                    label="Financial Impact Estimate"
                    type="text"
                    placeholder="e.g., $500K - $2M"
                    onChange={() => { }}
                />

                <Input
                    label="Strategic Objective Impacted"
                    type="text"
                    placeholder="e.g., Revenue Growth, Customer Satisfaction"
                    onChange={() => { }}
                />

                {/* Operational Impact */}
                <div>
                    <label className="block text-base mb-1">
                        Operational Impact
                    </label>
                    <Textarea
                        className="w-full border rounded px-3 py-2 min-h-[64px] resize-vertical text-xs"
                        placeholder="Describe the risk event, potential consequences, and circumstances under which it could occur"
                        required
                        onChange={() => { }}
                    />
                </div>

                {/* Stakeholder Impact */}
                <div>
                    <label className="block text-base mb-1">
                        Stakeholder Impact
                    </label>
                    <Textarea
                        className="w-full border rounded px-3 py-2 min-h-[48px] text-sm resize-vertical"
                        placeholder="Who is affected? (e.g., Customers, Investors, Employees)"
                    ></Textarea>
                </div>
            </div>
    )
}

export default RiskImpactContextForm