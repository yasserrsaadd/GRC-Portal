"use client";

import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { memo } from "react";
import { useController, useFormContext } from "react-hook-form";

const RHFSelect = memo(function RHFSelect({
  name,
  label,
  options,
  className,
}: { name: string; label: string; options: string[]; className?: string }) {
  const { control } = useFormContext();
  const { field, fieldState } = useController({ name, control });

  return (
    <div className={cn("space-y-1.5 md:col-span-1 w-full", className)}>
      <Label>{label}</Label>
      <Select value={field.value ?? ""} onValueChange={field.onChange}>

        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select" />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={o}>{o}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      {fieldState.error?.message && (
        <p className="text-xs text-destructive">{fieldState.error.message}</p>
      )}
    </div>
  );
});
export default RHFSelect;
