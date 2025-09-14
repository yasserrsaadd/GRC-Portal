import type React from "react";

export enum InputVariant {
  Outlined = "outlined",
  Filled = "filled",
  Soft = "soft",
}

export enum InputTone {
  Neutral = "neutral",
  Accent = "accent",
  Success = "success",
  Warning = "warning",
  Error = "error",
  Info = "info",
}

export enum InputSize {
  Small = "sm",
  Medium = "md",
  Large = "lg",
}

export enum InputType {
  Text = "text",
  Email = "email",
  Password = "password",
  Number = "number",
  Search = "search",
  Tel = "tel",
  Url = "url",
  Date = "date",
  Time = "time",
  DateTime = "datetime-local",
  Textarea = "textarea",
}

type Variantish<T> = T | Lowercase<keyof T> | Uppercase<keyof T>;

// Common props shared by input and textarea
interface CommonInputProps {
  variant?: Variantish<typeof InputVariant>;
  tone?: Variantish<typeof InputTone>;
  size?: Variantish<typeof InputSize>;

  id?: string;
  name?: string;
  label?: string;
  helperText?: string;
  error?: string | boolean;

  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;

  className?: string;     // wrapper
  inputClassName?: string;
  labelClassName?: string;
}

// Input element props (default)
export type TextInputProps = CommonInputProps &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> & {
    type?: Exclude<InputType, InputType.Textarea> | React.HTMLInputTypeAttribute;
  };

// Textarea variant (discriminated by type === "textarea")
export type TextareaProps = CommonInputProps &
  Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size" | "type"> & {
    type: InputType.Textarea;
    rows?: number;
    cols?: number;
  };

export type InputProps = TextInputProps | TextareaProps;
