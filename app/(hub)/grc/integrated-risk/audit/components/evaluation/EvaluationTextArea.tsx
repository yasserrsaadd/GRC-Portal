"use client";
import React from "react";
import type { ControllerRenderProps } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import type { EvaluationFormValues } from "@/schemas/audit-system/evaluationSchema";

type EvaluationTextAreaProps = ControllerRenderProps<EvaluationFormValues, "evaluation"> & {
  placeholder?: string;
};

function EvaluationTextAreaComponent({
  value,
  onChange,
  onBlur,
  name,
  placeholder = "Enter Text",
  ref,
}: EvaluationTextAreaProps) {
  return (
    <Textarea
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      ref={ref}
      placeholder={placeholder}
      className="resize-none"
    />
  );
}


export const EvaluationTextArea = React.memo(EvaluationTextAreaComponent);
EvaluationTextArea.displayName = "EvaluationTextArea";
