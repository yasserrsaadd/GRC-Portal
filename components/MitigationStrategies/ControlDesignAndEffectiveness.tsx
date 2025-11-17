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
            <div className="border-2 border-border-muted rounded-lg p-5">
                <h3 className="font-semibold  mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Control Design
                </h3>

                <div className="space-y-3">
                    <label
                        className={`flex items-center gap-3 cursor-pointer p-3 border-2 border-border-muted rounded-lg transition-colors ${
                            designRating === 'adequate' ? 'bg-primary/20' : ''
                        }`}
                    >
                        <input
                            type="radio"
                            name="design"
                            value="adequate"
                            checked={designRating === 'adequate'}
                            onChange={(e) => onDesignRatingChange(e.target.value)}
                            className="w-4 h-4"
                        />
                        <div>
                            <div className="font-medium ">Adequate</div>
                            <div className="text-xs">Control is properly designed to mitigate risk</div>
                        </div>
                    </label>

                    <label
                        className={`flex items-center gap-3 cursor-pointer p-3 border-2 border-border-muted rounded-lg transition-colors ${
                            designRating === 'inadequate' ? 'bg-primary/20' : ''
                        }`}
                    >
                        <input
                            type="radio"
                            name="design"
                            value="inadequate"
                            checked={designRating === 'inadequate'}
                            onChange={(e) => onDesignRatingChange(e.target.value)}
                            className="w-4 h-4"
                        />
                        <div>
                            <div className="font-medium ">Inadequate</div>
                            <div className="text-xs">Control design has gaps or weaknesses</div>
                        </div>
                    </label>
                </div>
            </div>

            <div className="border-2 border-border-muted rounded-lg p-5">
                <h3 className="font-semibold  mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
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