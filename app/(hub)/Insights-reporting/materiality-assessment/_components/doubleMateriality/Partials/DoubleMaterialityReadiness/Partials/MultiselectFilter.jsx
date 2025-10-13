import React, { useState } from "react";
import { CiFilter } from "react-icons/ci";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const options = ["Evidence", "Action Items", "Owner", "Due Date"];

export default function MultiselectFilter({ setValue, value }) {
  const [open, setOpen] = useState(false);

  const handleValueToggle = (val) => {
    setValue((current) =>
      current?.includes(val)
        ? current.filter((v) => v !== val)
        : [...current, val]
    );
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild className="bg-white dark:bg-[#1E1E1E] border">
        <Button
          variant="ghost"
          className="font-semibold w-full hover:text-black hover:bg-[#d4d6d5] flex justify-center items-center cursor-pointer py-1 text-nowrap"
        >
          <CiFilter className="mx-2" />
          Filter Columns
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-3 bg-white dark:bg-[#1E1E1E]" align="center">
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Filter Columns</h4>
          <div className="space-y-2">
            {options.map((item) => (
              <div key={item} className="flex items-center space-x-2">
                <Checkbox
                  id={item}
                  checked={value?.includes(item) || false}
                  onCheckedChange={() => handleValueToggle(item)}
                />
                <label
                  htmlFor={item}
                  className="text-sm font-normal cursor-pointer"
                >
                  {item}
                </label>
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
