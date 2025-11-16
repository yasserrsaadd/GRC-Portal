import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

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
                    <SelectTrigger id={inputId} className="w-full min-h-10 border-border">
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
                    className="border-border"
                />
            ) : (
                <Input
                    type={inputType}
                    id={inputId}
                    placeholder={inputPlaceholder}
                    value={value}
                    onChange={(e) => { onChange(inputType == 'number' ? parseFloat(e.target.value) : e.target.value); }}
                    required={required}
                    disabled={disabled}
                    min={min}
                    max={max}
                    step={step}
                    className={cn(hideNumberArrows && inputType === 'number' ? '[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none' : '', 'h-10 border-border')}
                />
            )}

            {description && (
                <p className="text-sm text-">{description}</p>
            )}
        </div>
    );
}

export default InputControl;