"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { memo, useCallback, useState } from "react";
import { FormProvider } from "react-hook-form";
import RHFTextarea from "../fields/RHFTextarea";
import LinkWorkingPaperDialog from "../models/LinkWorkingPaperDialog";

const WorkingPapersSection = memo(function WorkingPapersSection({
  form,
}: any) {
  const [open, setOpen] = useState(false);

  const openDialog = useCallback(() => setOpen(true), []);
  const onOpenChange = useCallback((v: boolean) => setOpen(v), []);

  return (
    <FormProvider {...form}>
      <Accordion type="single" collapsible className="rounded-lg bg-white border border-border-strong">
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
              {/* ======== The requested trigger (modified) ======== */}
              <div className="flex items-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={openDialog}
                >
                  📎 Add / Link Working Paper
                </Button>
              </div>
              {/* ================================================== */}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* New dialog exactly like the screenshot */}
      <LinkWorkingPaperDialog open={open} onOpenChange={onOpenChange} />
    </FormProvider>
  );
});

export default WorkingPapersSection;
