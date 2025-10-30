"use client";


import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { memo } from "react";
import { useController, useFormContext } from "react-hook-form";


const RHFDate = memo(function RHFDate({ name, label }: { name: string; label: string }) {
const { control } = useFormContext();
const { field, fieldState } = useController({ name, control });
return (
<div className="space-y-1.5">
<Label htmlFor={name}>{label}</Label>
<Input id={name} type="date" value={field.value ?? ""} onChange={(e) => field.onChange(e.target.value)} />
{fieldState.error?.message && <p className="text-xs text-destructive">{fieldState.error.message}</p>}
</div>
);
});
export default RHFDate;