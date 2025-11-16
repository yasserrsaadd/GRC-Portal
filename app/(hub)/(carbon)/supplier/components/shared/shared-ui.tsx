// shared-ui.tsx (clean & complete)

import type * as React from "react";
import { FormDescription, FormMessage } from "@/components/ui/form";

export const inputBorder = (hasError?: boolean) =>
  `border-2 ${hasError ? "border-destructive" : "border-input"}`;

export const fieldItemBase = "space-y-2";
export const errorText = "text-xs text-destructive";

export const Helper: React.FC<{ hasError: boolean; description?: React.ReactNode }> = ({
  hasError,
  description,
}) => (
  <div className="mt-1 min-h-[1rem] text-xs">
    {hasError ? (
      <FormMessage className={errorText} />
    ) : description ? (
      <FormDescription className="text-muted-foreground">{description}</FormDescription>
    ) : null}
  </div>
);
