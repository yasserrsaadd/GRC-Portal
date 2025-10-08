import type { ElementType, ReactNode } from "react";

export enum ButtonVariant {
  Primary = "primary",
  Outlined = "outlined",
  Ghost = "ghost",
}

export interface ButtonProps {
  variant?:
    | ButtonVariant
    | Lowercase<keyof typeof ButtonVariant>
    | Uppercase<keyof typeof ButtonVariant>;

  as?: ElementType;
  className?: string;
  children: ReactNode;
  [key: string]: any;
}
