import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type React from 'react';
import { useRef, useState } from 'react';
import { Input } from '../common';
import { Label } from '../ui/label';
import { Spinner } from '../ui/spinner';

interface GlobalSelectProps {
  label?: string;
  items: Array<{ value: string; itemName: React.ReactNode }>;
  placeholder?: string;
  value?: string;
  onChange?: (val: string) => void;
  required?: boolean;
  disabled?: boolean;
  loading?: boolean;
  search?: boolean;
  errorMessage?: string;
}

const GlobalSelect: React.FC<GlobalSelectProps> = ({
  label,
  items,
  placeholder = 'Select...',
  value,
  onChange,
  required = false,
  disabled,
  loading = false,
  search = false,
  errorMessage,
}) => {
  const [searchValue, setSearchValue] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const filteredItems = search
    ? items.filter((item) =>
        (item.itemName as string).toLowerCase().includes(searchValue.toLowerCase()),
      )
    : items;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      // Reset search when dropdown closes
      setSearchValue('');
    } else if (open && search) {
      // Focus search input when dropdown opens
      setTimeout(() => searchInputRef.current?.focus(), 0);
    }
  };

  return (
    <div className="w-full">
      {label && (
        <Label className="text-sm mb-1 block">
          {label} {required && <span className="text-danger">*</span>}{' '}
        </Label>
      )}
      <Select
        onValueChange={onChange}
        value={value}
        disabled={disabled}
        onOpenChange={handleOpenChange}
      >
        <SelectTrigger
          className={`w-full border-border-strong${disabled ? ' bg-muted cursor-not-allowed' : ''}`}
        >
          <SelectValue placeholder={placeholder} /> {loading && <Spinner />}
        </SelectTrigger>
        <SelectContent className="border-border-strong bg-bg-1">
          {search && (
            <div className="p-2 border-b border-border/30" onClick={(e) => e.stopPropagation()}>
              <Input
                ref={searchInputRef}
                placeholder="Search..."
                onChange={handleSearchChange}
                value={searchValue}
                onKeyDown={(e) => e.stopPropagation()}
              />
            </div>
          )}
          {filteredItems.map((item) => (
            <SelectItem className="hover:bg-selection-bg" key={item.value} value={item.value}>
              {item.itemName}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {errorMessage && <p className="text-danger font-semibold text-sm mt-1">{errorMessage}</p>}
    </div>
  );
};

export default GlobalSelect;
