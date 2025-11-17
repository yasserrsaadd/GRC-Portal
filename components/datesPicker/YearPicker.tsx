import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from 'lucide-react';
import { useState } from 'react';
import { Label } from '../ui/label';

import { IoIosArrowDown } from 'react-icons/io';

export default function YearPicker({ label, start = 2000, yearsCount = 20, selectedYear, setSelectedYear,disabled }: {
  start?: number, yearsCount?: number, selectedYear: number | null,
  label: string, setSelectedYear: (year: number) => void
  disabled?: boolean
}) {
  const [isOpen, setIsOpen] = useState(false);

  const years = Array.from({ length: yearsCount }, (_, i) => start + i);

  return (
    <div className="flex flex-row justify-between gap-2">
      <Label className="text-primary font-bold">
        {label}
      </Label>

      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            className="bg-background text-primary hover:bg-background justify-between text-left font-normal"
          >
            {selectedYear ? selectedYear : <IoIosArrowDown className='text-primary'/>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-1 border border-border-strong" align="start">
          <div className="max-h-64 overflow-y-auto p-2">
            <div className="grid grid-cols-3 gap-2">
              {years.map((year) => (
                <button
                disabled={disabled}
                  key={year}
                  onClick={() => {
                    setSelectedYear(year);
                    setIsOpen(false);
                  }}
                  className={`
                      px-3 py-2 text-sm rounded-md transition-colors
                      ${selectedYear === year
                      ? 'bg-primary'
                      : 'hover:bg-selection-bg'
                    }
                    `}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}