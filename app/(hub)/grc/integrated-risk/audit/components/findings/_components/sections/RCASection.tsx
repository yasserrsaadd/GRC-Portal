"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { memo, useCallback, useState } from "react";
import { FormProvider } from "react-hook-form";
import RHFTextarea from "../fields/RHFTextarea";
import { RCAFormState } from "../models/RCAFiveWhy/types";
import RCAFiveWhysModal from "../models/RCAFiveWhysModal";

type Props = { form: any };

function formatRCASummary(rca: RCAFormState) {
  const parts: string[] = [];
  if (rca.criteria) parts.push(`Criteria: ${rca.criteria}`);
  if (rca.condition) parts.push(`Condition: ${rca.condition}`);
  if (rca.impact) parts.push(`Impact: ${rca.impact}`);
  if (rca.evidenceIndex?.length) parts.push(`Evidence: ${rca.evidenceIndex.join(", ")}`);
  if (rca.whys?.length) {
    parts.push(rca.whys.map((w, i) => `Why ${i + 1}: ${w.answer?.trim() || "-"}`).join("\n"));
  }
  if (rca.successStatement) parts.push(`Success Cause: ${rca.successStatement}`);
  return parts.filter(Boolean).join("\n");
}

const RCASection = memo(function RCASection({ form }: Props) {
  const [rcaOpen, setRcaOpen] = useState(false);

  const handleSave = useCallback(
    (data: RCAFormState) => {
      const summary = formatRCASummary(data);
      form?.setValue?.("rcaSummary", summary, { shouldDirty: true, shouldTouch: true });

      try {
        const current = form?.getValues?.();
        if (current && Object.prototype.hasOwnProperty.call(current, "rcaJson")) {
          form.setValue("rcaJson", data, { shouldDirty: true });
        }
      } catch {

      }
    },
    [form]
  );

  return (
    <FormProvider {...form}>
      <Accordion type="single" collapsible className="rounded-lg border border-border-strong bg-white">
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
                className="!resize-none"
              />

              <div className="flex items-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setRcaOpen(true)}
                >
                  📄 RCA Detailed Analysis
                </Button>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>


      <RCAFiveWhysModal open={rcaOpen} onOpenChange={setRcaOpen} />
    </FormProvider>
  );
});

export default RCASection;
