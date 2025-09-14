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

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  variant?:
    | InputVariant
    | Lowercase<keyof typeof InputVariant>
    | Uppercase<keyof typeof InputVariant>;
  tone?:
    | InputTone
    | Lowercase<keyof typeof InputTone>
    | Uppercase<keyof typeof InputTone>;
  size?:
    | InputSize
    | Lowercase<keyof typeof InputSize>
    | Uppercase<keyof typeof InputSize>;
  type?: InputType | keyof typeof InputType;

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

  rows?: number;
  cols?: number;
}
