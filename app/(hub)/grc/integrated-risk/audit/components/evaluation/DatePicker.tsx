/* eslint-disable no-unused-vars */
"use client";
import { FiCalendar } from "react-icons/fi";
<<<<<<< HEAD
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
=======
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/common";
>>>>>>> 06d1b579261b361d18687917c64c8f0f23aa3564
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
<<<<<<< HEAD
          variant="PRIMARY"
          className="w-full flex items-center justify-between text-left font-normal"
=======
          variant="outlined"
          className="justify-start text-left font-normal w-full"
>>>>>>> 06d1b579261b361d18687917c64c8f0f23aa3564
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
