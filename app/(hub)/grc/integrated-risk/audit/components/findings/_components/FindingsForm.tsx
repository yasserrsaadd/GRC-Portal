"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { zodResolver } from "@hookform/resolvers/zod";
import { memo, useCallback } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "sonner";

import CauseConsequence from "./sections/CauseConsequence";
import FindingDetails from "./sections/FindingDetails";
import FindingMeta from "./sections/FindingMeta";
import OwnershipDates from "./sections/OwnershipDates";
import RCASection from "./sections/RCASection";
import RecommendationSection from "./sections/RecommendationSection";
import RecordsSection from "./sections/RecordsSection";
import WorkingPapersSection from "./sections/WorkingPapersSection";

import {
    FindingInputSchema,
    type Finding,
    type FindingFormValues,
} from "../lib/schemas/findings.schema";

const FindingsForm = memo(function FindingsForm({
    defaultEngagementId,
}: { defaultEngagementId: string }) {
    const form = useForm<FindingFormValues>({
        resolver: zodResolver(FindingInputSchema),
        defaultValues: {
            findingId: "",
            engagementId: defaultEngagementId,
            relatedControlId: "",
            criteria: "",
            condition: "",
            cause: "",
            consequence: "",
            priority: "High",
            owner: "",
            dueDate: "",
            rcaSummary: "",
        },
        mode: "onBlur",
    });

    const onSubmit: SubmitHandler<FindingFormValues> = useCallback((values) => {
        const data: Finding = FindingInputSchema.parse(values);
        console.log(data);
        toast.success("Finding saved");
    }, []);

    return (
        <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <FindingMeta form={form} />
            <FindingDetails form={form} />
            <CauseConsequence form={form} />
            <OwnershipDates form={form} />
            <RCASection form={form} />
            <WorkingPapersSection form={form} />
            <RecommendationSection form={form} />
            <RecordsSection />

            <Separator />
            <div className="flex items-center justify-end gap-2">
                <Button type="reset" variant="secondary" onClick={() => form.reset()}>
                    Clear
                </Button>
                <Button type="submit">Save</Button>
            </div>
        </form>
    );
});

export default FindingsForm;
