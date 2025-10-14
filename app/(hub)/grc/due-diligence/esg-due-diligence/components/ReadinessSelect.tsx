'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ReadinessLevel } from '@/lib/constants/readiness-config';

interface ReadinessSelectProps {
  value: number | null;
  onChange: (value: string) => void;
}

export function ReadinessSelect({ value, onChange }: ReadinessSelectProps) {
  const currentLevel = ReadinessLevel.find((level) => level.id === value);
  const displayValue = currentLevel?.level || '';

  return (
    <Select value={displayValue} onValueChange={onChange}>
      <SelectTrigger
        className="w-[220px] border-2"
        style={{
          backgroundColor: currentLevel?.bg || '#F3F4F6',
          color: currentLevel?.text || '#374151',
          borderColor: currentLevel?.border || '#D1D5DB',
          fontWeight: '500',
          fontSize: '14px',
        }}
      >
        <SelectValue placeholder="Select level" />
      </SelectTrigger>
      <SelectContent>
        {ReadinessLevel.map((level) => (
          <SelectItem key={level.id} value={level.level} className="cursor-pointer">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: level.text }} />
              {level.level}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
