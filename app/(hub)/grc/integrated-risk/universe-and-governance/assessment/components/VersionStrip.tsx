"use client";
import { Eye, History } from "lucide-react";
import { memo } from "react";
import { Bar, Pill } from "./Bars";


const VersionStrip = memo(function VersionStrip() {
return (
<Bar>
<div className="flex items-center gap-3">
<Pill label="Version: 1.2"/>
<span className="text-xs sm:text-[13px]">Last Updated: 15‑Oct‑2025 by John Smith</span>
</div>
<div className="flex items-center gap-3">
<span className="text-xs sm:text-[13px]">Effective: 01‑Nov‑2025</span>
<div className="hidden sm:flex items-center gap-3 text-xs">
<button className="inline-flex items-center gap-1 hover:text-foreground"><Eye className="h-3.5 w-3.5"/>Hide Risk Appetite Overlay</button>
<button className="inline-flex items-center gap-1 hover:text-foreground"><History className="h-3.5 w-3.5"/>View History</button>
</div>
</div>
</Bar>
);
});


export default VersionStrip;