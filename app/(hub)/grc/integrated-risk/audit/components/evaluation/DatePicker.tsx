/* eslint-disable no-unused-vars */
"use client";
import { FiCalendar } from "react-icons/fi";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/common";
import React from "react";

type DatePickerProps = {
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
};

function DatePickerComponent({ value, onChange, placeholder = "Select date" }: DatePickerProps) {
  const [open, setOpen] = React.useState(false);

  const handleSelect = (selectedDate: Date | undefined) => {
    onChange?.(selectedDate ?? null);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="PRIMARY"
          className="w-full flex items-center justify-between text-left font-normal"
        >
          <span className="text-sm">
            {value ? value.toLocaleDateString() : placeholder}
          </span>
          <FiCalendar className="h-4 w-4 text-gray-600" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="p-0 bg-[#fff]">
        <Calendar mode="single" selected={value ?? undefined} onSelect={handleSelect} />
      </PopoverContent>
    </Popover>
  );
}

export default React.memo(DatePickerComponent);
