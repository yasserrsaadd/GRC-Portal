"use client";
import React, { memo } from "react";


export const Bar = memo(function Bar({ children }: { children: React.ReactNode }) {
return (
<div className="w-full border-t border-b bg-muted/50 text-sm text-muted-foreground px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
{children}
</div>
);
});


export const Pill = memo(function Pill({ label }: { label: string }) {
return (
<span className="rounded-full border bg-background px-2.5 py-0.5 text-xs font-medium text-foreground shadow-sm">{label}</span>
);
});