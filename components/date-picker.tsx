"use client"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { CalendarIcon } from "lucide-react"
import * as React from "react"

// --- Helper Functions ---

/**
 * Formats a Date object to "DD/MM/YYYY" string.
 */
function formatDateToDMY(date: Date | undefined): string {
  if (!date) return ""
  try {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
    const year = date.getFullYear();
    // Ensure the year is valid (e.g., not 0001)
    if (year < 1000) return "";
    return `${day}/${month}/${year}`;
  } catch (error) {
    return "";
  }
}

/**
 * Parses a "DD/MM/YYYY" string back to a Date object.
 */
function parseDMYToDate(str: string): Date | undefined {
  const parts = str.split('/');
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed
    const year = parseInt(parts[2], 10);
    if (!isNaN(day) && !isNaN(month) && !isNaN(year) && year > 1000) {
      const date = new Date(year, month, day);
      // Final check: Does the constructed date match the input parts?
      // (e.g., 31/02/2025 would be parsed as 03/03/2025, which is a mismatch)
      if (date.getFullYear() === year && date.getMonth() === month && date.getDate() === day) {
        return date;
      }
    }
  }
  return undefined;
}

function isValidDate(date: Date | undefined): boolean {
  return date instanceof Date && !isNaN(date.getTime());
}

// --- Component Props Interface ---

export interface DatePickerProps {
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
  label: string;
  placeholder?: string;
  className?: string;
}

// --- Reusable Date Picker Component ---

export function DatePicker({
  value,
  onChange,
  label,
  placeholder = "DD/MM/YYYY",
  className,
}: DatePickerProps) {
  const uniqueId = React.useId();
  const [open, setOpen] = React.useState(false);
  
  // Internal state for the text input
  const [inputValue, setInputValue] = React.useState(formatDateToDMY(value));
  
  // Internal state for calendar navigation month
  const [month, setMonth] = React.useState<Date | undefined>(value || new Date());

  // Effect to sync internal input value if the 'value' prop changes from outside
  React.useEffect(() => {
    setInputValue(formatDateToDMY(value));
    if (isValidDate(value)) {
      setMonth(value);
    } else {
      // If value is cleared, reset month to today
      setMonth(new Date());
    }
  }, [value]);

  /**
   * Handles manual text input.
   * Updates the input field and attempts to parse the date.
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const strValue = e.target.value;
    setInputValue(strValue); // Update input field immediately

    // Try to parse the string to a valid date
    const parsedDate = parseDMYToDate(strValue);
    
    if (isValidDate(parsedDate)) {
      onChange(parsedDate); // Update external state (form)
      setMonth(parsedDate); // Sync calendar
    } else if (strValue === "") {
      onChange(undefined); // Clear date if input is empty
    }
  };

  /**
   * Handles date selection from the calendar.
   */
  const handleCalendarSelect = (date: Date | undefined) => {
    onChange(date); // Update external state (form)
    setInputValue(formatDateToDMY(date)); // Update internal input
    setOpen(false); // Close the popover
    if (isValidDate(date)) {
      setMonth(date); // Sync calendar
    }
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={uniqueId} className="px-1">
        {label}
      </Label>
      <div className="relative">
        <Input
          id={uniqueId}
          value={inputValue}
          placeholder={placeholder}
          className="bg-background pr-10 border-neutral-300"
          onChange={handleInputChange}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            }
          }}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              id={`${uniqueId}-button`}
              variant="ghost"
              aria-label="Open calendar"
              className="bg-background dark:bg-[#282828] absolute top-1/2 right-2 size-6 -translate-y-1/2 p-0"
            >
              <CalendarIcon className="size-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto overflow-hidden p-0 dark:bg-[#282828] bg-white "
            align="end"
            sideOffset={8}
          >
            <Calendar
              mode="single"
              selected={value}
              onSelect={handleCalendarSelect}
              month={month}
              onMonthChange={setMonth}
              fromYear={1900}
              toYear={2100}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}