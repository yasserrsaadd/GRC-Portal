import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import FormField from "./FormField";

type Option = {
  value: string;
  label: string;
};

type SelectFieldProps = {
  label: string;
  placeholder: string;
  options: Option[];
  defaultValue?: string;
  className?: string;
  // eslint-disable-next-line no-unused-vars
  onChange?: (value: string) => void;
};

export default function SelectField({
  label,
  placeholder,
  options,
  defaultValue,
  className,
  onChange,
}: SelectFieldProps) {
  return (
    <FormField label={label} className={className}>
      <Select defaultValue={defaultValue} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormField>
  );
}
