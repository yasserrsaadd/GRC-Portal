"use client";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { FaRegCircleCheck } from "react-icons/fa6";


export default function AITransparency() {
    const items = [
        {
            title: "Spend-based calculation",
            desc: "Uses your annual spend amount × verified emission factors for each supplier category",
        },
        {
            title: "Regional carbon intensity",
            desc: "Applies grid electricity factors by country (e.g., China: 0.644, US: 0.386 kgCO₂/kWh)",
        },
        {
            title: "Sector adjustments",
            desc: "Multiplies by industry-specific factors (manufacturing: 1.2×, technology: 0.7×)",
        },
        {
            title: "Confidence scoring",
            desc: "Higher scores for suppliers with complete data (sector, region, actual spend provided)",
        },
    ];

    return (
        <Card className="border border-dashed border-emerald-200  shadow-none">
            <CardHeader>
                {/* Header */}
                <div className="flex items-center gap-2 p-0">
                    <FaRegCircleCheck className="text-emerald-600 w-5 h-5" />
                    <h2 className="font-semibold text-emerald-700 text-base">
                        AI transparency
                    </h2>
                </div>
            </CardHeader>
            <CardContent className="p-5 bg-emerald-50/40">
                {/* List */}
                <ul className="space-y-3 text-[14px] text-gray-700">
                    {items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                            <div className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-300 shrink-0" />
                            <p>
                                <strong>{item.title}:</strong> {item.desc}.
                            </p>
                        </li>
                    ))}
                </ul>

            </CardContent>
            <CardFooter>

                {/* Footer text */}
                <p className="mt-4 text-xs text-gray-600">
                    All factors are transparent and based on established methodologies — no
                    “black box” algorithms.
                </p>
            </CardFooter>
        </Card>
    );
}
