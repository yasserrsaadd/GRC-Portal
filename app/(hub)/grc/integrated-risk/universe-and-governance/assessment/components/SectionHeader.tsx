"use client";
import React, { memo } from "react";


const SectionHeader = memo(function SectionHeader({
title,
actions,
}: { title: string; actions?: React.ReactNode }) {
return (
<div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3">
<h2 className="text-[15px] sm:text-base font-semibold tracking-tight text-foreground">{title}</h2>
<div className="flex items-center gap-2">{actions}</div>
</div>
);
});


export default SectionHeader;


