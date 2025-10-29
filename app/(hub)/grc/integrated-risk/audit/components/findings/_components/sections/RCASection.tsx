"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { memo } from "react";
import { FormProvider } from "react-hook-form";
import RHFTextarea from "../fields/RHFTextarea";

const RCASection = memo(function RCASection({ form }: any) {
    return (
        <FormProvider {...form}>
            <Accordion type="single" collapsible className="rounded-lg border">
                <AccordionItem value="rca">
                    <AccordionTrigger className="px-4">
                        Root Cause Analysis (RCA) / SCA
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                        <div className="grid gap-3 md:grid-cols-2">
                            <RHFTextarea
                                name="rcaSummary"
                                label="RCA Summary"
                                placeholder="Document analysis, evidence, and validation of root cause..."
                            />
                            <div className="flex items-end">
                                <Button type="button" variant="outline" size="sm">
                                    📄 RCA Detailed Analysis
                                </Button>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </FormProvider>
    );
});

export default RCASection;
