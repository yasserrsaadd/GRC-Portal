"use client";

import { memo } from "react";
import type { UseFormReturn } from "react-hook-form";
import { FiInfo } from "react-icons/fi";
import type { IroFormValues } from "../../types";

import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ImpactContextFieldsProps {
  form: UseFormReturn<IroFormValues>;
}

const ImpactContextFields = memo(function ImpactContextFields({
  form,
}: ImpactContextFieldsProps) {
  const { control } = form;

  return (
    <div className="border-t border-border/60 px-4 py-5 sm:px-5 sm:py-6">
      {/* Info banner نفس اللى فى الصورة */}
      <div className="mb-4 flex items-start gap-2 rounded-lg border border-emerald-100 bg-emerald-50/80 px-3 py-2.5 text-xs text-emerald-900">
        <span className="mt-0.5">
          <FiInfo className="h-4 w-4" />
        </span>
        <p className="leading-relaxed">
          Basic impact context for ERM. Detailed financial/ESG analysis happens in the
          Double Materiality Assessment module.
        </p>
      </div>

      <div className="space-y-4">
        {/* Financial Impact Estimate */}
        <FormField
          control={control}
          name="financialImpactEstimate"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Financial Impact Estimate
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="e.g., 500K - $2M"
                  className="text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Strategic Objective Impacted */}
        <FormField
          control={control}
          name="strategicObjectiveImpacted"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Strategic Objective Impacted
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="e.g., Revenue Growth, Customer Satisfaction"
                  className="text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Operational Impact */}
        <FormField
          control={control}
          name="operationalImpact"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Operational Impact
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Brief description of operational consequences"
                  className="min-h-[80px] resize-none text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Stakeholder Impact */}
        <FormField
          control={control}
          name="stakeholderImpact"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Stakeholder Impact
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Who is affected? (e.g., Customers, Investors, Employees)"
                  className="min-h-[80px] resize-none text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
});

export default ImpactContextFields;
