"use client";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";




interface DatePickerProps {
  date?: Date | null;
  // eslint-disable-next-line no-unused-vars
  onDateChange?: (selectedDate: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

function DatePicker({
  date,
  onDateChange,
  placeholder = "Select a date",
  disabled = false,
  className = ""
}: DatePickerProps) {
  const [opened, setOpened] = useState(false);

  const handleDateChange = (selectedDate: Date | undefined) => {
    onDateChange?.(selectedDate);
    setOpened(false);
  };

  return (
    <div className={`flex gap-2 items-center ${className}`}>
      <Popover open={opened} onOpenChange={setOpened}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-auto justify-start text-left font-normal"
            disabled={disabled}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "dd/MM/yyyy") : placeholder}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 bg-white dark:bg-[#282828]" align="start">
          <Calendar
            mode="single"
            selected={date ?? undefined}
            onSelect={handleDateChange}
            disabled={(date) => date < new Date()}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default DatePicker;