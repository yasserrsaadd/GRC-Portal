"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, X } from "lucide-react";
import * as React from "react";

interface Option {
  value: string;
  label: string;
}

interface MultiSelectProps {
  data: Option[];
  value: string[];
  // eslint-disable-next-line no-unused-vars
  onChange: (values: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function MultiSelect({ data, value, onChange, placeholder, disabled }: MultiSelectProps) {
  const [open, setOpen] = React.useState(false);

  const isSelected = (val: string) => value.includes(val);

  const toggleValue = (val: string) => {
    if (isSelected(val)) {
      onChange(value.filter((v) => v !== val));
    } else {
      onChange([...value, val]);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-between flex-wrap min-h-[40px] h-auto",
            // Add bg-muted if disabled
            disabled ? "bg-muted cursor-not-allowed" : ""
          )}
          disabled={disabled}
        >
          <div className="flex flex-wrap gap-1">
            {value.length > 0 ? (
              value.map((val, index) => {
                const opt = data.find((d) => d.value === val);
                return (
                  <Badge
                    key={`${val}-${index}`}
                    variant="secondary"
                    className="flex items-center group gap-1 bg-bg-5 text-primary px-2 py-1"
                  >
                    {opt?.label ?? val}
                    <div
                      className={cn(
                        "cursor-pointer hover:text-danger transition-colors",
                        disabled ? "pointer-events-none opacity-50" : ""
                      )}
                      onClick={(e) => {
                        if (disabled) return;
                        e.stopPropagation();
                        toggleValue(val);
                      }}
                    >
                      <X />
                    </div>
                  </Badge>
                );
              })
            ) : (
              <span className="text-muted-foreground">{placeholder || "Select..."}</span>
            )}
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50 shrink-0" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[250px] bg-bg-2 p-0">
        <Command>
          <CommandInput placeholder="Search..." disabled={disabled} />
          <CommandList>
            <CommandEmpty>No items found.</CommandEmpty>
            {data.map((opt) => (
              <CommandItem
                key={opt.value}
                value={opt.value}
                keywords={[opt.label, opt.value]}
                onSelect={(currentValue) => {
                  if (!disabled) toggleValue(currentValue);
                }}
                className={disabled ? "pointer-events-none opacity-50" : "cursor-pointer"}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    isSelected(opt.value) ? "opacity-100" : "opacity-0"
                  )}
                />
                {opt.label}
              </CommandItem>
            ))}

          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
