import { Edit, Link2, Plus, Trash2 } from "lucide-react";

const LinkedRisks = () => {
    const linkedRisks = [
        { id: 'IM057', name: 'Carbon Emission Reporting Inaccuracy', currentRisk: 12, level: 'High' },
        { id: 'IM023', name: 'Renewable Energy Supply Disruption', currentRisk: 8, level: 'Medium' }
    ];
    return (
            <div className="border-2 border-border-muted rounded-lg">
                <div
                    className="w-full flex items-center justify-between p-5 transition-colors"
                >
                    <div className="flex items-center gap-2">
                        <Link2 className="w-5 h-5 text-primary" />
                        <h3 className="font-semibold">Linked Risks</h3>
                    </div>
                </div>
                <div className="p-5">
                    <div className="space-y-3 mb-4">
                        {linkedRisks.map(risk => (
                            <div key={risk.id} className="flex items-center justify-between border border-border-muted rounded-lg p-4 transition-colors">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-sm font-bold">{risk.id}</span>
                                        <span
                                            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                                risk.level.toLowerCase() === 'high'
                                                    ? 'bg-info-muted'
                                                    : risk.level.toLowerCase() === 'medium'
                                                    ? 'bg-warning-muted'
                                                    : ''
                                            }`}
                                        >
                                            {risk.level}
                                        </span>
                                    </div>
                                    <p className="text-sm ">{risk.name}</p>
                                    <div className="mt-2 text-xs text-gray-500">
                                        Current Risk Score: <span className="font-semibold ">{risk.currentRisk}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 ml-4">
                                    <button className="p-2 rounded-lg transition-colors" title="View Risk Details">
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button className="p-2 rounded-lg transition-colors" title="Unlink Risk">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-600 hover:border-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 font-medium">
                        <Plus className="w-4 h-4" />
                        Link Additional Risks
                    </button>
                </div>

            </div>
    )
}

export default LinkedRisks