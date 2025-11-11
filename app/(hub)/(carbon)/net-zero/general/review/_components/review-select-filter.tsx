'use client';

import { useState } from 'react';
import { CiFilter } from 'react-icons/ci';
import { Checkbox } from '@/components/ui/checkbox';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';

function ReviewSelectFilter({
  setValue,
  value,
}: {
  setValue: (value: string[]) => void;
  value: string[];
}) {
  const [open, setOpen] = useState(false);
  const statusOptions = ['Pending', 'Accepted', 'Rejected'];

  const handleValueSelect = (val: string) => {
    const newValue = value?.includes(val) 
      ? value?.filter((v) => v !== val) 
      : [...(value || []), val];
    setValue(newValue);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-center font-semibold text-[#9C9C9C] dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <CiFilter className="mr-2 text-[#9E939A]" />
          Filter Status
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-3 dark:text-gray-300 dark:bg-bg-2 bg-white">
        <div className="space-y-2 ">
          {statusOptions.map((item) => {
            const isChecked = value?.includes(item);

            return (
              <div
                key={item}
                className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                onClick={() => handleValueSelect(item)}
              >
                <Checkbox
                  checked={isChecked}
                  onCheckedChange={() => handleValueSelect(item)}
                  className="data-[state=checked]:!text-white"
                />
                <span className="text-sm">{item}</span>
              </div>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default ReviewSelectFilter;