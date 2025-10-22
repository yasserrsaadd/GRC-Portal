
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import React from "react";

interface GlobalSelectProps {
  label: string;
  items: Array<{ value: string; itemName: string }>;
  placeholder?: string;
  value?: string;
  onChange?: (val: string) => void;
}

const GlobalSelect: React.FC<GlobalSelectProps> = ({
  label,
  items,
  placeholder = "Select...",
  value,
  onChange,
}) => {
  return (
    <div className="w-full">
      <label className="text-sm font-medium">{label}</label>
      <Select
        onValueChange={onChange}
        value={value}
      >
        <SelectTrigger className="w-full mt-1 border-border-strong">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="border-border-strong bg-bg-1">
          {items.map((item) => (
            <SelectItem className="hover:bg-selection-bg" key={item.value} value={item.value}>
              {item.itemName}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default GlobalSelect