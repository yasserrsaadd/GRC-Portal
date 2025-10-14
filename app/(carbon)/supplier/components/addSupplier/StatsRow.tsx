"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Database, ShieldCheck, Users } from "lucide-react";
import React, { memo } from "react";


export const StatsRow = memo(function StatsRow({
stats,
}: {
stats: { totalSuppliers: number; dataReceived: number; estimatedCO2e: number };
}) {
return (
<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
<StatCard title="Total Suppliers" value={stats.totalSuppliers} icon={<Users className="h-5 w-5" />} variant="primary" />
<StatCard title="Data Received" value={stats.dataReceived} icon={<Database className="h-5 w-5" />} variant="success" />
<StatCard title={<span>AI Estimated <span className="uppercase">tCO₂e</span></span>} value={stats.estimatedCO2e.toLocaleString()} icon={<ShieldCheck className="h-5 w-5" />} variant="danger" emphasis />
</div>
);
});


const StatCard = memo(function StatCard({
title,
value,
icon,
variant = "primary",
emphasis,
}: {
title: React.ReactNode;
value: React.ReactNode;
icon?: React.ReactNode;
variant?: "primary" | "success" | "danger";
emphasis?: boolean;
}) {
const styles =
variant === "success"
? "bg-emerald-50 border-emerald-200"
: variant === "danger"
? "bg-rose-50 border-rose-200"
: "bg-blue-50 border-blue-200";


return (
<Card className={`border ${styles} shadow-none`}>
<CardContent className="flex items-center justify-between p-5">
<div>
<div className="text-sm text-muted-foreground">{title}</div>
<div className={`font-semibold ${emphasis ? "text-2xl" : "text-xl"}`}>{value}</div>
</div>
<div className="opacity-70">{icon}</div>
</CardContent>
</Card>
);
});