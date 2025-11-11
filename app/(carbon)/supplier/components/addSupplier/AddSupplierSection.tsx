"use client";
import { memo, useCallback, useState } from "react";
import type { SupplierFormValues } from "@/lib/validations/suppliers";
import { AddSupplierForm } from "./AddSupplierForm";
import AITransparency from "./AITransparency";
import { SuppliersStatsSection } from "./SuppliersStatsSection";

const initialStats = { totalSuppliers: 3, dataReceived: 1, estimatedCO2e: 58500 };

export const AddSupplierSection = memo(function AddSupplierSection() {
    const [stats, setStats] = useState(initialStats);


    const onSubmitted = useCallback((values: SupplierFormValues) => {
        setStats((s) => ({
            ...s,
            totalSuppliers: s.totalSuppliers + 1,
            dataReceived: values.sector ? s.dataReceived + 1 : s.dataReceived,
            estimatedCO2e: Math.round((s.estimatedCO2e || 0) + (values.annualSpend ? Number(values.annualSpend) * 0.42 : 100)),
        }));
    }, []);


    return (
        <div className="space-y-6">
            <AddSupplierForm onSubmitted={onSubmitted} />
            <SuppliersStatsSection />
            <AITransparency />
        </div>
    );
});