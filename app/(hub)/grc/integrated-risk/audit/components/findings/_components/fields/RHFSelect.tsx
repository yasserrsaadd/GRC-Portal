"use client";


import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { memo } from "react";
import { useController, useFormContext } from "react-hook-form";


const RHFSelect = memo(function RHFSelect({ name, label, options }: { name: string; label: string; options: string[] }) {
const { control } = useFormContext();
const { field, fieldState } = useController({ name, control });
return (
<div className="space-y-1.5">
<Label>{label}</Label>
<Select value={field.value ?? ""} onValueChange={field.onChange}>
<SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
<SelectContent>
{options.map((o) => (
<SelectItem key={o} value={o}>{o}</SelectItem>
))}
</SelectContent>
</Select>
{fieldState.error?.message && <p className="text-xs text-destructive">{fieldState.error.message}</p>}
</div>
);
});
export default RHFSelect;