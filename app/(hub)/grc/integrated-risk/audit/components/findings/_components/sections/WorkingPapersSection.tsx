"use client";

import { memo } from "react";
import { FormProvider } from "react-hook-form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import RHFTextarea from "../fields/RHFTextarea";

const WorkingPapersSection = memo(function WorkingPapersSection({ form }: any) {
    return (
        <FormProvider {...form}>
            <Accordion type="single" collapsible className="rounded-lg border">
                <AccordionItem value="wp">
                    <AccordionTrigger className="px-4">
                        Linked Working Papers
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                        <div className="grid gap-3 md:grid-cols-2">
                            <RHFTextarea
                                name="linkedWorkingPapers"
                                label="Associated Working Papers"
                                placeholder="Enter linked WP IDs or descriptions..."
                            />
                            <div className="flex items-end">
                                <Button type="button" variant="outline" size="sm">
                                    📎 Add / Link Working Paper
                                </Button>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </FormProvider>
    );
});

export default WorkingPapersSection;
