

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type React from "react";
import { Label } from "../ui/label";
import { Spinner } from "../ui/spinner";
import { Input } from "../common";
import { useState } from "react";

interface GlobalSelectProps {
  label?: string;
  items: Array<{ value: string ; itemName: React.ReactNode }>;
  placeholder?: string;
  value?: string ;
  onChange?: (val: string) => void;
  required?: boolean;
  disabled?: boolean;
  loading?: boolean;
  search?: boolean;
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
  search = false,
  errorMessage,
}) => {
  const [searchValue, setSearchValue] = useState('');
  const filteredItems = search ? items.filter((item) => (item.itemName as string).toLowerCase().includes(searchValue.toLowerCase())) : items;
  return (
    <div className="w-full">
      {label && <Label className="text-sm mb-1 block">{label} {required && <span className="text-danger">*</span>} </Label>}
      <Select
        onValueChange={onChange}
        value={value}
        disabled={disabled}
      >
        <SelectTrigger
          className={`w-full border-border-strong${disabled ? " bg-muted cursor-not-allowed" : ""}`}
        >
          <SelectValue placeholder={placeholder} /> {loading && <Spinner />}
        </SelectTrigger>
        <SelectContent className="border-border-strong bg-bg-1">
          {search && <div className="p-2">
            <Input placeholder="Search..." onChange={(e) => setSearchValue(e.target.value)} />
          </div>}
          {(filteredItems).map((item) => (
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