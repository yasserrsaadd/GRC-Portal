"use client";
import DatePicker from "@/app/(hub)/grc/integrated-risk/audit/components/evaluation/DatePicker";
import { FileUpload } from "@/app/(hub)/grc/integrated-risk/audit/components/evaluation/FileUpload";
import type { SelectFieldProps } from "@/app/(hub)/grc/integrated-risk/audit/components/evaluation/SelectField";
import SelectField from "@/app/(hub)/grc/integrated-risk/audit/components/evaluation/SelectField";
import React from "react";
import type { ControllerRenderProps } from "react-hook-form";

// Controlled Select
export const ControlledSelect = React.memo(
  ({
    field,
    ...props
  }: { field: ControllerRenderProps<any, any> } & Omit<SelectFieldProps, "onChange" | "defaultValue">) => (
    <SelectField
      {...props}
      value={field.value || ""}
      onChange={(val: string) => field.onChange(val)}
    />
  )
);
ControlledSelect.displayName = "ControlledSelect";
// Controlled Date
export const ControlledDate = React.memo(
  ({ field, ...props }: { field: ControllerRenderProps<any, any> } & any) => (
    <DatePicker
      {...props}
      date={field.value}
      onDateChange={(date: Date | undefined) => field.onChange(date)}
    />
  )
);
ControlledDate.displayName = "ControlledDate";

// Controlled File Upload
export const ControlledFileUpload = React.memo(
  ({ field, ...props }: { field: ControllerRenderProps<any, any> } & any) => (
    <FileUpload
      {...props}
      onFileSelected={(file: File) => field.onChange(file)}
      fileName={field.value?.name}
    />
  )
);
ControlledFileUpload.displayName = "ControlledFileUpload";

