"use client";

import { memo } from "react";
import type { UseFormReturn } from "react-hook-form";
import { FiCalendar } from "react-icons/fi";
import type { IroFormValues } from "../../types";

import {
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface RiskTreatmentFieldsProps {
  form: UseFormReturn<IroFormValues>;
}

const DateInputWithIcon = memo(function DateInputWithIcon(props: {
  value: string;
  onChange: (value: string) => void;
}) {
  const { value, onChange } = props;
  return (
    <div className="relative">
      <Input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pr-9 text-sm"
      />
      <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground">
        <FiCalendar className="h-4 w-4" />
      </span>
    </div>
  );
});

const RiskTreatmentFields = memo(function RiskTreatmentFields({
  form,
}: RiskTreatmentFieldsProps) {
  const { control } = form;

  return (
    <div className="border-t border-border/60 px-4 py-5 sm:px-5 sm:py-6">
      <div className="space-y-4">
        {/* Risk Response Strategy */}
        <FormField
          control={control}
          name="responseStrategy"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Risk Response Strategy<span className="text-red-500"> *</span>
              </FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Select treatment strategy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="accept">Accept</SelectItem>
                    <SelectItem value="mitigate">Mitigate</SelectItem>
                    <SelectItem value="transfer">Transfer</SelectItem>
                    <SelectItem value="avoid">Avoid</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Target Residual Risk Score */}
        <FormField
          control={control}
          name="targetResidualScore"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Target Residual Risk Score
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="e.g., 6"
                  className="text-sm"
                />
              </FormControl>
              <FormDescription className="mt-1 text-[11px] text-muted-foreground">
                What risk level are we aiming to achieve?
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Treatment Justification */}
        <FormField
          control={control}
          name="treatmentJustification"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Treatment Justification
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Explain why this treatment strategy was selected"
                  className="min-h-[96px] resize-none text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Next Review Date */}
        <FormField
          control={control}
          name="nextReviewDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Next Review Date
              </FormLabel>
              <FormControl>
                <DateInputWithIcon
                  value={field.value}
                  onChange={field.onChange}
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

export default RiskTreatmentFields;
