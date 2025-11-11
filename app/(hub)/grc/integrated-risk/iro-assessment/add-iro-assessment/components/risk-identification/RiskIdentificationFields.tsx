
"use client";

import { memo } from "react";
import type { UseFormReturn } from "react-hook-form";
import { FiCalendar } from "react-icons/fi";
import type { IroFormSectionProps } from "../../types/index";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface RiskIdentificationFieldsProps {
  form: UseFormReturn<IroFormSectionProps>;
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

const RiskIdentificationFields = memo(function RiskIdentificationFields({
  form,
}: IroFormSectionProps) {
  const { control } = form;

  return (
    <div className="border-t border-border/60 px-4 py-5 sm:px-5 sm:py-6">
      <div className="space-y-4">
        {/* Risk ID */}
        <FormField
          control={control}
          name="riskId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Risk ID
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  readOnly
                  className="bg-muted/40 text-sm"
                />
              </FormControl>
              <FormDescription className="mt-1 text-[11px] text-muted-foreground">
                Auto-generated upon creation
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Risk Event / Title */}
        <FormField
          control={control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Risk Event / Title<span className="text-red-500"> *</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="e.g., Supply chain disruption from single-source supplier"
                  className="text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Risk Description */}
        <FormField
          control={control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Risk Description<span className="text-red-500"> *</span>
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Describe the risk event, potential consequences, and circumstances under which it could occur"
                  className="min-h-[96px] resize-none text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Risk Category */}
        <FormField
          control={control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Risk Category<span className="text-red-500"> *</span>
              </FormLabel>
              <FormControl>
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Operational Risk" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="operational">Operational Risk</SelectItem>
                    <SelectItem value="financial">Financial Risk</SelectItem>
                    <SelectItem value="compliance">
                      Compliance / Regulatory Risk
                    </SelectItem>
                    <SelectItem value="strategic">Strategic Risk</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Risk Owner */}
        <FormField
          control={control}
          name="owner"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Risk Owner<span className="text-red-500"> *</span>
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Search and select risk owner"
                  className="text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Division / Business Unit */}
        <FormField
          control={control}
          name="division"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Division / Business Unit
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="e.g., Supply Chain Operations"
                  className="text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Date Identified */}
        <FormField
          control={control}
          name="dateIdentified"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-medium text-muted-foreground">
                Date Identified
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

export default RiskIdentificationFields;
