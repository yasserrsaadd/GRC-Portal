"use client";

import { memo } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { IroFormValues } from "../../types";

import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface EsgIndicatorsFieldsProps {
  form: UseFormReturn<IroFormValues>;
}

const EsgIndicatorsFields = memo(function EsgIndicatorsFields({
  form,
}: EsgIndicatorsFieldsProps) {
  const { control } = form;

  return (
    <div className="border-t border-border/60 px-4 py-5 sm:px-5 sm:py-6">
      <div className="space-y-4">
        {/* ESG Dimension */}
        <FormField
          control={control}
          name="esgDimension"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                ESG Dimension
              </FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Select dimension" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="environmental">Environmental</SelectItem>
                    <SelectItem value="social">Social</SelectItem>
                    <SelectItem value="governance">Governance</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* ESG Sub-category */}
        <FormField
          control={control}
          name="esgSubCategory"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                ESG Sub-category
              </FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Select sub-category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="climate">Climate &amp; Emissions</SelectItem>
                    <SelectItem value="labour">Labour &amp; Human Rights</SelectItem>
                    <SelectItem value="governance">Governance &amp; Compliance</SelectItem>
                    {/* زوّد اللى تحبه بعدين */}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Value Chain Position */}
        <FormField
          control={control}
          name="valueChainPosition"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Value Chain Position
              </FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Select position" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upstream">Upstream</SelectItem>
                    <SelectItem value="operations">Own Operations</SelectItem>
                    <SelectItem value="downstream">Downstream</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Sustainability Impact Notes */}
        <FormField
          control={control}
          name="sustainabilityNotes"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Sustainability Impact Notes
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Brief notes on sustainability/ESG implications"
                  className="min-h-[96px] resize-none text-sm"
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

export default EsgIndicatorsFields;
