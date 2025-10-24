'use client'
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface VehicleGroupProps {
    GroupName: string;
}

export default function VehicleGroup({ GroupName }: VehicleGroupProps) {
    return (
        <>
            <h2>Group {GroupName}</h2>
            <section className="grid grid-cols-5 gap-x-4">
                <InputControl
                    label="Number of Loans"
                    inputType="number"
                    inputPlaceholder="e.g., 500"
                    description="Loans in this group"
                    onChange={(value) => console.log(value)}
                    required
                    hideNumberArrows
                    min={0}
                />
                <InputControl
                    label="Total Outstanding ($M)"
                    inputType="number"
                    inputPlaceholder="e.g., 12.5"
                    description="Million USD"
                    onChange={(value) => console.log(value)}
                    required
                    hideNumberArrows
                    min={0}
                />
                <InputControl
                    label="Avg Vehicle Value ($)"
                    inputType="number"
                    inputPlaceholder="e.g., 35000"
                    description="At origination"
                    onChange={(value) => console.log(value)}
                    required
                    hideNumberArrows
                    min={0}
                />
                <InputControl
                    label="Vehicle Category"
                    inputType="select"
                    options={[
                        { value: 'sedan', label: 'Sedan' },
                        { value: 'suv', label: 'SUV' },
                        { value: 'truck', label: 'Truck' },
                        { value: 'van', label: 'Van' },
                        { value: 'other', label: 'Other' },
                    ]}
                    inputPlaceholder="Select category"
                    onChange={(value) => console.log(value)}
                    required
                />
                <InputControl
                    label="Fuel Type"
                    inputType="select"
                    inputPlaceholder="Select fuel"
                    options={[
                        { value: 'gasoline', label: 'Gasoline' },
                        { value: 'diesel', label: 'Diesel' },
                        { value: 'hybrid', label: 'Hybrid' },
                        { value: 'electric', label: 'Electric' },
                        { value: 'other', label: 'Other' },
                    ]}
                    onChange={(value) => console.log(value)}
                    required
                />
                <InputControl
                    label="Year Range"
                    inputType="select"
                    inputPlaceholder="Select year range"
                    options={[
                        { value: 'before-2000', label: 'Before 2000' },
                        { value: '2000-2010', label: '2000-2010' },
                        { value: '2011-2020', label: '2011-2020' },
                        { value: '2021-present', label: '2021-Present' },
                    ]}
                    onChange={(value) => console.log(value)}
                    required
                />
                <InputControl
                    label="Avg Annual Mileage"
                    inputType="number"
                    inputPlaceholder="12000"
                    description="Miles/year"
                    onChange={(value) => console.log(value)}
                    required
                    hideNumberArrows
                    min={0}
                />
                <InputControl
                    label="Avg Loan Term (years)"
                    inputType="number"
                    inputPlaceholder="5"
                    onChange={(value) => console.log(value)}
                    required
                    hideNumberArrows
                    min={0}
                />
                <InputControl
                    label="Data Source"
                    inputType="select"
                    inputPlaceholder="Select Source"
                    options={[
                        { value: 'internal', label: 'Internal Database' },
                        { value: 'third-party', label: 'Third-Party Provider' },
                        { value: 'other', label: 'Other' },
                    ]}
                    onChange={(value) => console.log(value)}
                    required
                />
                <InputControl
                    label="Emission Factor"
                    inputType="number"
                    inputPlaceholder="Auto-Calculated"
                    description="g CO₂/km or kWh/100km"
                    onChange={(value) => console.log(value)}
                    required
                    hideNumberArrows
                    min={0}
                />
                <div className="col-span-5 grid grid-cols-4 gap-x-4">
                    <InputControl
                        label="Attribution Factor (LTV)"
                        inputType="number"
                        inputPlaceholder="e.g., 0.85"
                        description="numeric field (0–1 range)"
                        onChange={(value) => console.log(value)}
                        required
                        hideNumberArrows
                        min={0}
                    />
                    <InputControl
                        label="Fuel Consumption"
                        inputType="number"
                        inputPlaceholder="12000"
                        description="(litres/km or litres/100km)"
                        onChange={(value) => console.log(value)}
                        required
                        hideNumberArrows
                        min={0}
                    />
                    <InputControl
                        label="Electricity Consumption"
                        inputType="number"
                        inputPlaceholder="12000"
                        description="(litres/km or litres/100km)"
                        onChange={(value) => console.log(value)}
                        required
                        hideNumberArrows
                        min={0}
                    />
                    <InputControl
                        label="Consumption Period"
                        inputType="select"
                        inputPlaceholder="e.g., Annual"
                        options={[
                            { value: 'annual', label: 'Annual' },
                            { value: 'monthly', label: 'Monthly' },
                            { value: 'other', label: 'Other' },
                        ]}
                        onChange={(value) => console.log(value)}
                        required
                    />
                </div>
            </section>
        </>
    );
}

interface InputControlProps {
    label: string;
    inputType?: 'text' | 'number' | 'email' | 'password' | 'date' | 'time' | 'datetime-local' | 'tel' | 'url' | 'select' | 'textarea';
    inputPlaceholder?: string;
    description?: string;
    onChange: (value: string) => void;
    value?: string;
    required?: boolean;
    disabled?: boolean;
    hideNumberArrows?: boolean;
    options?: { value: string; label: string }[]; // For select dropdowns
    min?: number;
    max?: number;
    step?: number;
    rows?: number; // For textarea
    className?: string;
}

const InputControl = ({
    label,
    inputType = 'text',
    inputPlaceholder,
    description,
    onChange,
    value,
    required = false,
    disabled = false,
    hideNumberArrows = false,
    options,
    min,
    max,
    step,
    rows = 4,
    className
}: InputControlProps) => {
    const inputId = label.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className={`grid grid-rows-3 min-w-full max-w-sm items-start ${className || ''}`}>
            <Label htmlFor={inputId} className="h-full">
                {label}
                {required && <span className="text-danger ml-1">*</span>}
            </Label>

            {inputType === 'select' && options ? (
                <Select
                    value={value}
                    onValueChange={onChange}
                    disabled={disabled}
                    required={required}
                >
                    <SelectTrigger id={inputId} className="w-full min-h-10">
                        <SelectValue placeholder={inputPlaceholder || 'Select an option'} />
                    </SelectTrigger>
                    <SelectContent position="popper">
                        {options.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            ) : inputType === 'textarea' ? (
                <Textarea
                    id={inputId}
                    placeholder={inputPlaceholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    required={required}
                    disabled={disabled}
                    rows={rows}
                />
            ) : (
                <Input
                    type={inputType}
                    id={inputId}
                    placeholder={inputPlaceholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    required={required}
                    disabled={disabled}
                    min={min}
                    max={max}
                    step={step}
                    className={cn(hideNumberArrows && inputType === 'number' ? '[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none' : '', 'h-10')}
                />
            )}

            {description && (
                <p className="text-sm text-">{description}</p>
            )}
        </div>
    );
}
