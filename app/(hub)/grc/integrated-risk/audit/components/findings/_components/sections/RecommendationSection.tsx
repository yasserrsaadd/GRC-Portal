"use client";

import { Card } from "@/components/ui/card";
import { memo } from "react";
import { FormProvider } from "react-hook-form";
import RHFTextarea from "../fields/RHFTextarea";

const RecommendationSection = memo(function RecommendationSection({ form }: any) {
    return (
        <FormProvider {...form}>
            <Card className="p-4 md:p-5 space-y-4 bg-white border-none">
                <RHFTextarea
                    name="auditRecommendation"
                    label="Audit Recommendation"
                    placeholder="What should management do to address the root cause?"
                />
                <RHFTextarea
                    name="managementResponse"
                    label="Management Action Plan & Response"
                    placeholder="Actions, responsibilities, timelines, evidence references"
                />
            </Card>
        </FormProvider>
    );
});

export default RecommendationSection;
