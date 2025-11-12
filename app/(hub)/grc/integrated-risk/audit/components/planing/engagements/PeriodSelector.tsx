import YearPicker from '@/components/datesPicker/YearPicker';
import GlobalSelect from '@/components/globalSelect/GlobalSelect';
import { Label } from '@/components/ui/label';
import React from 'react';

interface Period {
    start: string;
    end: string;
}

interface PeriodSelectorProps {
    period: Period;
    setPeriod: (period: Period) => void;
    type?: string;
}

const PeriodSelector: React.FC<PeriodSelectorProps> = ({ period, setPeriod,type }) => {

    const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];

    const parseQuarter = (quarterStr: string): { quarter: string; year: number } => {
        const [quarter, year] = quarterStr.split(' ');
        return { quarter, year: parseInt(year) };
    };

    const formatQuarter = (quarter: string, year: number): string => {
        return `${quarter} ${year}`;
    };

    const handleStartChange = (type: 'quarter' | 'year', value: string) => {
        const { quarter, year } = parseQuarter(period.start);
        const newStart = type === 'quarter'
            ? formatQuarter(value, year)
            : formatQuarter(quarter, parseInt(value));
        setPeriod({ ...period, start: newStart });
    };

    const handleEndChange = (type: 'quarter' | 'year', value: string) => {
        const { quarter, year } = parseQuarter(period.end);
        const newEnd = type === 'quarter'
            ? formatQuarter(value, year)
            : formatQuarter(quarter, parseInt(value));
        setPeriod({ ...period, end: newEnd });
    };

    const startParsed = parseQuarter(period.start);
    const endParsed = parseQuarter(period.end);

    // INSERT_YOUR_CODE
    React.useEffect(() => {
        setPeriod({ ...period });
    }, [period.start, period.end]);

    return (
        <div className="rounded-2xl">
            <div className="space-y-3">
                {/* Start Period */}
                <div className="space-y-3">

                    <div className="flex gap-4">
                        <div className="flex-1">
                            <GlobalSelect
                                label={'Start Period Quarter'}
                                placeholder="Select Quarter"
                                items={quarters.map(q => ({ itemName: q, value: q }))}
                                value={startParsed.quarter}
                                onChange={(val) => handleStartChange('quarter', val)}
                            />
                        </div>
                        <div className="flex-1 space-y-2 mt-2">
                            <Label>
                                Select Year
                            </Label>
                            <YearPicker
                            label=''
                            selectedYear={startParsed.year}
                             setSelectedYear={(val) => handleStartChange('year', String(val))}
                             start={2000}
                             yearsCount={51}
                            />
                        </div>
                    </div>
                </div>

                {/* End Period */}
                <div className="space-y-3">
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <GlobalSelect
                                label={'End Period Quarter'}
                                placeholder="Select Quarter"
                                items={quarters.map(q => ({ itemName: q, value: q }))}
                                value={endParsed.quarter}
                                onChange={(val) => handleEndChange('quarter', val)}
                            />
                        </div>
                        <div className="flex-1 space-y-3 mt-1">
                            <Label>
                                Select Year
                            </Label>
                            <YearPicker
                                label=''
                                selectedYear={endParsed.year}
                                setSelectedYear={(val) => handleEndChange('year', String(val))}
                                start={2000}
                                yearsCount={51}
                            />
                        </div>
                    </div>
                </div>

                {/* Display Selected Period */}
                <div className="mt-2 p-1 border-b border-muted mb-5">
                    <p className="text-sm mb-2">Selected Period</p>
                    <p className="text-lg text-text-muted">
                        {period.start} — {period.end}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PeriodSelector;