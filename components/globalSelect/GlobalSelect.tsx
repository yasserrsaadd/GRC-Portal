

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type React from "react";
import { Spinner } from "../ui/spinner";

interface GlobalSelectProps {
  label?: string;
  items: Array<{ value: string ; itemName: React.ReactNode }>;
  placeholder?: string;
  value?: string ;
  onChange?: (val: string) => void;
  required?: boolean;
  disabled?: boolean;
  loading?: boolean;
  errorMessage?: string;
}

const GlobalSelect: React.FC<GlobalSelectProps> = ({
  label,
  items,
  placeholder = "Select...",
  value,
  onChange,
  required = false,
  disabled,
  loading = false,
  errorMessage,
}) => {
  return (
    <div className="w-full">
      {label && <label className="text-base mb-1 block">{label} {required && <span className="text-danger">*</span>} </label>}
      <Select
        onValueChange={onChange}
        value={value}
        disabled={disabled}
      >
        <SelectTrigger
          className={`w-full border-border-strong${disabled ? " bg-muted cursor-not-allowed" : ""}`}
          className={`w-full border-border-strong${disabled ? " bg-muted cursor-not-allowed" : ""}`}
        >
          <SelectValue placeholder={placeholder} /> {loading && <Spinner />}
        </SelectTrigger>
        <SelectContent className="border-border-strong bg-bg-1">
          {items.map((item) => (
            <SelectItem className="hover:bg-selection-bg" key={item.value} value={item.value}>
              {item.itemName}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {errorMessage && <p className="text-danger font-semibold text-sm mt-1">{errorMessage}</p>}
    </div>
  );
};

export default GlobalSelect