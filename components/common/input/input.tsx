// "components/common/input/Input.tsx"
import React, { forwardRef, useId } from "react";
import { cn, normalizeVariant } from "@/lib/utils";
import {
  InputProps,
  InputVariant,
  InputSize,
  InputType,
  InputTone,
} from "@/lib/types/input.types";

const sizeStyles: Record<InputSize, string> = {
  [InputSize.Small]: "h-8 px-3 text-sm",
  [InputSize.Medium]: "h-10 px-4 text-base",
  [InputSize.Large]: "h-12 px-4 text-lg",
};

const labelSizes: Record<InputSize, string> = {
  [InputSize.Small]: "text-sm",
  [InputSize.Medium]: "text-base",
  [InputSize.Large]: "text-lg",
};

/* Map tone -> semantic border/text/ring utilities */
const toneToBorder = (tone: InputTone) => {
  switch (tone) {
    case InputTone.Accent:
      return "border-accent focus:border-focus";
    case InputTone.Success:
      return "border-success focus:border-success";
    case InputTone.Warning:
      return "border-warning focus:border-warning";
    case InputTone.Error:
      return "border-destructive focus:border-destructive";
    case InputTone.Info:
      return "border-info focus:border-info";
    case InputTone.Neutral:
    default:
      return "border-default focus:border-focus";
  }
};

const toneToRing = (tone: InputTone) => {
  // Requires optional @utility ring-* (see snippet). If you don't add it, remove ring-* classes below.
  switch (tone) {
    case InputTone.Accent:
      return "focus-visible:ring-focus";
    case InputTone.Success:
      return "focus-visible:ring-success";
    case InputTone.Warning:
      return "focus-visible:ring-warning";
    case InputTone.Error:
      return "focus-visible:ring-destructive";
    case InputTone.Info:
      return "focus-visible:ring-info";
    case InputTone.Neutral:
    default:
      return "focus-visible:ring-focus";
  }
};

const softBgByTone = (tone: InputTone) => {
  switch (tone) {
    case InputTone.Success:
      return "bg-success-soft";
    case InputTone.Warning:
      return "bg-warning-soft";
    case InputTone.Error:
      return "bg-destructive-soft";
    case InputTone.Info:
      return "bg-info-soft";
    case InputTone.Accent:
    case InputTone.Neutral:
    default:
      return "bg-inset";
  }
};

const baseField =
  "w-full rounded-lg border transition-[border-color,box-shadow,background-color,color] duration-200 " +
  "placeholder:color-muted color-primary " +
  "focus:outline-none focus-visible:ring-2 disabled:cursor-not-allowed " +
  "disabled:opacity-60 read-only:cursor-default";

const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  (
    {
      variant = InputVariant.Outlined,
      tone = InputTone.Neutral,
      size = InputSize.Medium,
      type = InputType.Text,

      id,
      name,
      label,
      helperText,
      error,

      leftIcon,
      rightIcon,
      leftSlot,
      rightSlot,

      className,
      inputClassName,
      labelClassName,

      rows = 4,
      cols,

      ...props
    },
    ref
  ) => {
    const autoId = useId();
    const inputId = id || autoId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;
    const hasError = Boolean(error);

    // Allow string/enum for variant + tone
    const v = normalizeVariant(InputVariant, variant);
    const tBase = normalizeVariant(InputTone, tone);
    const t = hasError ? InputTone.Error : tBase;

    const paddingLeft = leftIcon || leftSlot ? "pl-10" : "";
    const paddingRight = rightIcon || rightSlot ? "pr-10" : "";

    const outlined = cn(
      baseField,
      "bg-inset",
      toneToBorder(t),
      toneToRing(t),
      sizeStyles[size],
      paddingLeft,
      paddingRight
    );

    const filled = cn(
      baseField,
      "bg-inset border-subtle",
      toneToBorder(t),
      toneToRing(t),
      sizeStyles[size],
      paddingLeft,
      paddingRight
    );

    const soft = cn(
      baseField,
      softBgByTone(t),
      "border-subtle",
      toneToBorder(t),
      toneToRing(t),
      sizeStyles[size],
      paddingLeft,
      paddingRight
    );

    const fieldClass =
      v === InputVariant.Filled ? filled : v === InputVariant.Soft ? soft : outlined;

    const describedBy = [
      hasError ? errorId : null,
      helperText ? helperId : null,
      props["aria-describedby"],
    ]
      .filter(Boolean)
      .join(" ");

    const controlProps = {
      id: inputId,
      name,
      "aria-invalid": hasError || props["aria-invalid"],
      "aria-describedby": describedBy || undefined,
      ref,
      ...props,
      className: cn(fieldClass, inputClassName),
    };

    const renderControl = () =>
      type === InputType.Textarea ? (
        <textarea {...controlProps} rows={rows} cols={cols} />
      ) : (
        <input {...controlProps} type={type} />
      );

    return (
      <div className={cn("w-full", className)}>
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "block mb-2 color-primary",
              labelSizes[size],
              hasError ? "color-destructive" : ""
            )}
          >
            {label}
          </label>
        )}

        <div className="relative">
          {(leftIcon || leftSlot) && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 color-muted">
              {leftIcon || leftSlot}
            </div>
          )}

          {renderControl()}

          {(rightIcon || rightSlot) && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 color-muted">
              {rightIcon || rightSlot}
            </div>
          )}
        </div>

        {helperText && !hasError && (
          <p id={helperId} className="mt-1 text-sm color-secondery">
            {helperText}
          </p>
        )}

        {hasError && typeof error === "string" && (
          <p id={errorId} className="mt-1 text-sm color-destructive" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
