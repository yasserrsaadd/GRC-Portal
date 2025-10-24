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
    <Card className="border border-dashed border-emerald-200 shadow-none">
      <CardHeader>
        <h3 className="flex items-center gap-2 p-0 text-base font-semibold text-emerald-700">
          <FaRegCircleCheck className="h-5 w-5 text-emerald-600" aria-hidden="true" />
          AI transparency
        </h3>
      </CardHeader>

      <CardContent className="bg-emerald-50/40 p-5">
        {/* List */}
        <ul className="space-y-3 text-[14px] text-gray-700">
          {items.map((item) => (
            <li key={item.title} className="flex items-start gap-2">
              <FaRegCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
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
          All factors are transparent and based on established methodologies — no “black box” algorithms.
        </p>
      </CardFooter>
    </Card>
  );
}
