"use client";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Info } from "lucide-react";
import { memo } from "react";


export const AITransparency = memo(function AITransparency() {
return (
<Card className="border border-muted/60">
<CardHeader className="pb-2 flex flex-row items-center justify-between">
<CardTitle className="text-base flex items-center gap-2">
<Info className="h-4 w-4" /> AI transparency
</CardTitle>
<Badge variant="secondary" className="rounded-full">No black-box</Badge>
</CardHeader>
<Separator />
<CardContent className="pt-6">
<ul className="space-y-3 text-sm text-muted-foreground">
<li className="leading-relaxed">
<strong>Spend-based calculation:</strong> Uses your annual spend amount × verified emission factors for each supplier category.
</li>
<li className="leading-relaxed">
<strong>Regional carbon intensity:</strong> Applies grid electricity factors by country (e.g., China: 0.644, US: 0.386 kgCO₂/kWh).
</li>
<li className="leading-relaxed">
<strong>Sector adjustments:</strong> Multiplies by industry-specific factors (manufacturing: 1.2×, technology: 0.7×).
</li>
<li className="leading-relaxed">
<strong>Confidence scoring:</strong> Higher scores for suppliers with complete data (sector, region, spend).
</li>
</ul>
<p className="mt-4 text-xs text-muted-foreground">
All factors are transparent and based on established methodologies — no “black box” algorithms.
</p>
</CardContent>
</Card>
);
});