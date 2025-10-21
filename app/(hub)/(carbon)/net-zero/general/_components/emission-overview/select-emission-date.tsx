import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from '@/components/ui/command';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { FaCalendarAlt } from 'react-icons/fa';
import { useEmissionOverviewStore } from '@/lib/stores/emissionOverviewStore';
import { useEffect, useState } from 'react';
const SelectionEmissionDate = () => {
  const { data, setSelectedDates } = useEmissionOverviewStore();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  const toggleSelect = (value: string) => {
    setSelected((prev) => {
      if (prev.includes(value)) return prev.filter((v) => v !== value);
      return [...prev, value];
    });
  };

  const allDates = Array.from(
    new Set(data?.sources_breakdown.flatMap((asset) => Object.keys(asset.monthly_emissions))),
  );

  useEffect(() => {
    setSelectedDates(selected);
  }, [selected]);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" className="w-fit justify-between bg-transparent border-blue-400 text-blue-400 hover:bg-blue-50 hover:text-blue-400">
          <FaCalendarAlt className="mr-2" /> <span>Select Dates</span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command className="bg-white dark:bg-[#282828] border-0">
          <CommandInput placeholder="Search Date..." />
          <CommandEmpty>No Dates found.</CommandEmpty>
          <CommandGroup>
            {allDates.map((date) => (
              <CommandItem
                key={date}
                onSelect={() => toggleSelect(date)}
                className={`${selected.includes(date) ? 'text-blue-600' : ''} `}
              >
                <Check
                  className={cn(
                    'mr-2 h-4 w-4',
                    selected.includes(date) ? 'opacity-100 text-blue-600' : 'opacity-0',
                  )}
                />
                {date}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default SelectionEmissionDate;
