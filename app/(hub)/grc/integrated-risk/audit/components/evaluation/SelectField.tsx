
/* eslint-disable no-unused-vars */
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import FormField from "../../../../../../../components/ui/form-field";

type Option = {
  value: string;
  label: string;
};

export type SelectFieldProps = {
  label?: string;
  placeholder: string;
  options: Option[];
  defaultValue?: string;
  className?: string;
  onChange?: (value: string) => void;
  value?: string;
  showLabel?: boolean;
};

export default function SelectField({
  label,
  placeholder,
  options,
  className,
  onChange,
  value,
  showLabel = true,
}: SelectFieldProps) {
  const hasLabels = Array.isArray(options) && options.every((opt) => opt.label && opt.value);
  
  // ✅ FIX 1: تحويل "Auto" و strings الفاضية لـ undefined عشان الـ placeholder يظهر
  const shouldShowPlaceholder = !value || value.trim() === "" || value === "Auto";
  const displayValue = shouldShowPlaceholder ? undefined : value;

  const selectContent = (
    <Select 
      value={displayValue} 
      onValueChange={(val) => onChange?.(val || "")}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      {hasLabels ? (
        <SelectContent className="bg-bg-2">
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      ) : (
        <SelectContent className="bg-bg-2">
          <SelectItem value="">No data</SelectItem>
        </SelectContent>
      )}
    </Select>
  );

  if (!showLabel) {
    return <div className={className}>{selectContent}</div>;
  }

  return (
    <FormField label={label ?? ""} classNames={{container: className}}>
      {selectContent}
    </FormField>
  );
}