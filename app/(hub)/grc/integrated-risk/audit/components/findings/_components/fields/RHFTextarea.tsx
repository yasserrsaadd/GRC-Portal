"use client";


import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { memo } from "react";
import { useFormContext } from "react-hook-form";


const RHFTextarea = memo(function RHFTextarea({ name, label, placeholder }: { name: string; label: string; placeholder?: string }) {
const { register, formState } = useFormContext();
const err = formState.errors[name]?.message as string | undefined;
return (
<div className="space-y-1.5 md:col-span-1">
<Label htmlFor={name}>{label}</Label>
<Textarea id={name} rows={4} {...register(name)} placeholder={placeholder} />
{err && <p className="text-xs text-destructive">{err}</p>}
</div>
);
});
export default RHFTextarea;