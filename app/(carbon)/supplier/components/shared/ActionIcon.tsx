"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";

type ActionIconProps = React.ComponentProps<typeof Button> & {
  label: string;
  children: React.ReactNode;
};

export const ActionIcon = React.memo(function ActionIcon({
  label,
  children,
  className,
  ...rest
}: ActionIconProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      className={[
        "h-8 w-8 rounded-md",
        "hover:bg-transparent hover:text-inherit",
        "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
        "transition-none",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </Button>
  );
});
