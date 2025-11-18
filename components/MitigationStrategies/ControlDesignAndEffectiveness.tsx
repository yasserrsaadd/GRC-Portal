import { CheckCircle, Shield } from 'lucide-react';

interface ControlDesignAndEffectivenessProps {
    designRating: string;
    onDesignRatingChange: (value: string) => void;
    operatingEffectiveness: number;
    onOperatingEffectivenessChange: (value: number) => void;
}

const ControlDesignAndEffectiveness = ({
    designRating,
    onDesignRatingChange,
    operatingEffectiveness,
    onOperatingEffectivenessChange,
}: ControlDesignAndEffectivenessProps) => {
    return (
        <div className="space-y-6">
            <div className="border-2 border-border-strong rounded-lg p-5">
                <h3 className="text-lg mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    Control Design
                </h3>

                <div className="space-y-3 grid grid-cols-2 gap-2">
                    <label
                        className={`flex items-center gap-3 cursor-pointer p-3 border-2 border-border-strong rounded-lg transition-colors ${
                            designRating === 'manual' ? 'bg-primary/20' : ''
                        }`}
                    >
                        <input
                            type="radio"
                            name="design"
                            value="manual"
                            checked={designRating === 'manual'}
                            onChange={(e) => onDesignRatingChange(e.target.value)}
                            className="w-4 h-4"
                        />
                        <div>
                            <div className="font-medium">Manual</div>
                            <div className="text-xs">Processes executed by people with minimal/no automation</div>
                        </div>
                    </label>
                    <label
                        className={`flex items-center gap-3 cursor-pointer p-3 border-2 border-border-strong rounded-lg transition-colors ${
                            designRating === 'automated' ? 'bg-primary/20' : ''
                        }`}
                    >
                        <input
                            type="radio"
                            name="design"
                            value="automated"
                            checked={designRating === 'automated'}
                            onChange={(e) => onDesignRatingChange(e.target.value)}
                            className="w-4 h-4"
                        />
                        <div>
                            <div className="font-medium">Automated</div>
                            <div className="text-xs">Processes executed solely by technology/systems</div>
                        </div>
                    </label>
                    <label
                        className={`flex items-center gap-3 cursor-pointer p-3 border-2 border-border-strong rounded-lg transition-colors ${
                            designRating === 'hybrid' ? 'bg-primary/20' : ''
                        }`}
                    >
                        <input
                            type="radio"
                            name="design"
                            value="hybrid"
                            checked={designRating === 'hybrid'}
                            onChange={(e) => onDesignRatingChange(e.target.value)}
                            className="w-4 h-4"
                        />
                        <div>
                            <div className="font-medium">Hybrid</div>
                            <div className="text-xs">Combination of manual and automated steps</div>
                        </div>
                    </label>
                    <label
                        className={`flex items-center gap-3 cursor-pointer p-3 border-2 border-border-strong rounded-lg transition-colors ${
                            designRating === 'key' ? 'bg-primary/20' : ''
                        }`}
                    >
                        <input
                            type="radio"
                            name="design"
                            value="key"
                            checked={designRating === 'key'}
                            onChange={(e) => onDesignRatingChange(e.target.value)}
                            className="w-4 h-4"
                        />
                        <div>
                            <div className="font-medium">Key</div>
                            <div className="text-xs">Essential control required to prevent/detect material misstatement</div>
                        </div>
                    </label>
                    <label
                        className={`flex items-center gap-3 cursor-pointer p-3 border-2 border-border-strong rounded-lg transition-colors ${
                            designRating === 'non-key' ? 'bg-primary/20' : ''
                        }`}
                    >
                        <input
                            type="radio"
                            name="design"
                            value="non-key"
                            checked={designRating === 'non-key'}
                            onChange={(e) => onDesignRatingChange(e.target.value)}
                            className="w-4 h-4"
                        />
                        <div>
                            <div className="font-medium">Non-Key</div>
                            <div className="text-xs">Control that is not essential to mitigate the primary risk</div>
                        </div>
                    </label>
                </div>
            </div>

            <div className="border-2 border-border-strong rounded-lg p-5">
                <h3 className="text-lg mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Operating Effectiveness
                </h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Current Rating:</span>
                        <span className="text-2xl font-bold">{operatingEffectiveness} / 5</span>
                    </div>

                    <input
                        type="range"
                        min="1"
                        max="5"
                        value={operatingEffectiveness}
                        onChange={(e) => onOperatingEffectivenessChange(Number(e.target.value))}
                        className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-bg-5"
                    />

                    <div className="flex justify-between text-xs">
                        <span className="text-center">1<br />Ineffective</span>
                        <span className="text-center">2<br />Weak</span>
                        <span className="text-center">3<br />Moderate</span>
                        <span className="text-center">4<br />Strong</span>
                        <span className="text-center">5<br />Highly<br />Effective</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ControlDesignAndEffectiveness;