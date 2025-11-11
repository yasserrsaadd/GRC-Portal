"use client";

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { memo } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { IroFormValues } from "../../types";

interface RiskAssessmentFieldsProps {
  form: UseFormReturn<IroFormValues>;
}

const RiskAssessmentFields = memo(function RiskAssessmentFields({
  form,
}: RiskAssessmentFieldsProps) {
  const { control } = form;

  return (
    <div className="border-t border-border/60 px-4 py-5 sm:px-5 sm:py-6">
      <div className="space-y-4">
        {/* Likelihood */}
        <FormField
          control={control}
          name="likelihood"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Likelihood<span className="text-red-500"> *</span>
              </FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="3 - Possible (30–60%)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 - Rare (&lt;10%)</SelectItem>
                    <SelectItem value="2">2 - Unlikely (10–30%)</SelectItem>
                    <SelectItem value="3">3 - Possible (30–60%)</SelectItem>
                    <SelectItem value="4">4 - Likely (60–80%)</SelectItem>
                    <SelectItem value="5">5 - Almost Certain (&gt;80%)</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Impact Severity */}
        <FormField
          control={control}
          name="impactSeverity"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Impact Severity<span className="text-red-500"> *</span>
              </FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="3 - Moderate ($100K–$1M)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 - Insignificant (&lt;$10K)</SelectItem>
                    <SelectItem value="2">2 - Minor ($10K–$100K)</SelectItem>
                    <SelectItem value="3">3 - Moderate ($100K–$1M)</SelectItem>
                    <SelectItem value="4">4 - Major ($1M–$5M)</SelectItem>
                    <SelectItem value="5">5 - Severe (&gt;$5M)</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Current Control Effectiveness */}
        <FormField
          control={control}
          name="controlEffectiveness"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Current Control Effectiveness
              </FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="2 - Partially Effective" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 - Ineffective</SelectItem>
                    <SelectItem value="2">2 - Partially Effective</SelectItem>
                    <SelectItem value="3">3 - Fully Effective</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Risk Velocity */}
        <FormField
          control={control}
          name="riskVelocity"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Risk Velocity
              </FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Slow (Months to materialize)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="slow">Slow (Months to materialize)</SelectItem>
                    <SelectItem value="medium">Medium (Weeks to materialize)</SelectItem>
                    <SelectItem value="fast">Fast (Days to materialize)</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormDescription className="mt-1 text-[11px] text-muted-foreground">
                How quickly can this risk materialize?
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
});

export default RiskAssessmentFields;
