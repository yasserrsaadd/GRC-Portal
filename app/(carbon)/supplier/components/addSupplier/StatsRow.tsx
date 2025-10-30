"use client";
import type React from "react";
import { memo } from "react";
import { Card, CardContent } from "@/components/ui/card";

export const StatsRow = memo(function StatsRow({
    stats,
}: {
    stats: { totalSuppliers: number; dataReceived: number; estimatedCO2e: number };
}) {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <StatCard
                title="Total Suppliers"
                value={stats.totalSuppliers}
                variant="primary"
            />
            <StatCard
                title="Data Received"
                value={stats.dataReceived}
                variant="success"
            />
            <StatCard
                title={
                    <span>
                        AI Estimated <span className="uppercase">tCO₂e</span>
                    </span>
                }
                value={stats.estimatedCO2e.toLocaleString()}
                variant="danger"
                emphasis
            />
        </div>
    );
});

const StatCard = memo(function StatCard({
    title,
    value,
    variant = "primary",
    emphasis,
}: {
    title: React.ReactNode;
    value: React.ReactNode;
    variant?: "primary" | "success" | "danger";
    emphasis?: boolean;
}) {

    const bgStyles =
        variant === "success"
            ? "bg-emerald-50 border-emerald-200"
            : variant === "danger"
                ? "bg-rose-50 border-rose-200"
                : "bg-blue-50 border-blue-200";


    const textColor =
        variant === "success"
            ? "text-emerald-700"
            : variant === "danger"
                ? "text-rose-700"
                : "text-blue-700";

    return (
        <Card className={`border ${bgStyles} shadow-none`}>
            <CardContent
                className={`flex items-center justify-between p-5 ${textColor}`}
            >
                <div>
                    <div className="text-base opacity-80">{title}</div>
                    <div className={`font-semibold ${emphasis ? "text-3xl" : "text-4xl"}`}>
                        {value}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
});
