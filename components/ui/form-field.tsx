import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import type React from 'react';

type FormFieldProps = {
  label: string;
  children: React.ReactNode;
  error?: string;
  classNames?: {
    container?: string;
    label?: string;
    error?: string;
  };
};

export default function FormField({ label, error, children, classNames = { container: 'flex flex-col gap-1' } }: FormFieldProps) {
  return (
    <div className={cn('w-full', classNames.container)}>
      <Label className={cn("text-sm font-medium", classNames.label)}>{label}</Label>
      {children}
      {error && <p className={cn("text-sm text-red-600", classNames.error)}>{error}</p>}
    </div>
  );
} 
