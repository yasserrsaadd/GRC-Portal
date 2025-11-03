import { Calendar } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Label } from '../ui/label';

export default function YearPicker({ label, start = 2000, yearsCount = 20, selectedYear, setSelectedYear }: {
  start?: number, yearsCount?: number, selectedYear: number | null,
  label: string, setSelectedYear: (year: number) => void
}) {
  const [isOpen, setIsOpen] = useState(false);

  const years = Array.from({ length: yearsCount }, (_, i) => start + i);

  return (
    <div>
      <Label className="text-sm mb-1 text-color-primary">
        {label}
      </Label>

      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-start text-left font-normal"
          >
            <Calendar className="mr-2 h-4 w-4" />
            {selectedYear ? selectedYear : "Pick a year"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-1 border border-border-strong  bg-bg-1" align="start">
          <div className="max-h-64 overflow-y-auto p-2">
            <div className="grid grid-cols-3 gap-2">
              {years.map((year) => (
                <button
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

      {/* {selectedYear && (
          <p className="mt-4 text-sm text-gray-600">
            Selected year: <span className="font-semibold">{selectedYear}</span>
          </p>
        )} */}
    </div>
  );
}