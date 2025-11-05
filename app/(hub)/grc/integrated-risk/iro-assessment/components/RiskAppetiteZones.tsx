"use client";
import React, { memo } from "react";
import SectionHeader from "./SectionHeader";


const Zone = memo(function Zone({
title,
range,
desc,
className,
icon,
}: { title: string; range: string; desc: string; className: string; icon: React.ReactNode }) {
return (
<div className={`rounded-xl border px-4 py-3 flex items-start gap-3 ${className}`}>
<div className="text-xl leading-none pt-0.5">{icon}</div>
<div>
<div className="text-sm font-semibold">{title} <span className="opacity-75">({range})</span></div>
<div className="text-xs opacity-80 mt-0.5">{desc}</div>
</div>
</div>
);
});


const RiskAppetiteZones = memo(function RiskAppetiteZones() {
return (
<div className="overflow-hidden">
<SectionHeader title="Risk Appetite Zones" />
<div className="p-4 sm:p-6 space-y-3">
<Zone
title="Within Appetite"
range="1–6"
desc="Acceptable · Standard controls sufficient"
className="border-success/30 bg-success/10 text-success"
icon={<span>◌</span>}
/>
<Zone
title="Review Required"
range="7–12"
desc="Tolerable zone · Enhanced controls needed"
className="border-warning/30 bg-warning/10 text-warning"
icon={<span>◔</span>}
/>
<Zone
title="Outside Appetite"
range="13–25"
desc="Unacceptable · Immediate escalation required"
className="border-danger/30 bg-danger/10 text-danger"
icon={<span>✕</span>}
/>
</div>
</div>
);
});


export default RiskAppetiteZones;