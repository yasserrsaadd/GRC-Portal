"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import * as React from "react";
import { memo } from "react";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";


type Variant = "dialog" | "popover";

export type GuideClientProps = {
  label?: string;     
  title?: string;        
  description?: string;   
  className?: string;      
  variant?: Variant;       
  popoverAlign?: "start" | "center" | "end";
  popoverSide?: "top" | "right" | "bottom" | "left";
  children?: React.ReactNode; 
};


export const GuideClient = memo(function GuideClient({
  label = "Guide",
  title = "Quick Guide",
  description = "Helpful tips & steps for this page.",
  className,
  variant = "dialog",
  popoverAlign = "center",
  popoverSide = "bottom",
  children,
}: GuideClientProps) {
  const TriggerButton = (
    <Button
      type="button"
      className={cn(
        "group relative inline-flex items-center gap-2 rounded-full px-4 py-2",
        "border border-sky-100 bg-sky-50/70 text-sky-900 shadow-sm",
        "hover:bg-sky-50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
        "transition-all",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-sky-600/20 via-teal-600/20 to-cyan-600/20 blur-[2px] opacity-70 group-hover:opacity-90"
      />
      <span className="relative inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-b from-sky-700 to-teal-700 text-white shadow">
        <HiOutlineQuestionMarkCircle aria-hidden="true" />
      </span>
      <span className="relative font-semibold">{label}</span>
    </Button>
  );

  if (variant === "popover") {
    return (
      <Popover>
        <PopoverTrigger asChild>{TriggerButton}</PopoverTrigger>
        <PopoverContent
          align={popoverAlign}
          side={popoverSide}
          className="w-[320px] rounded-xl border bg-background/95 backdrop-blur p-4 shadow-lg"
        >
          {children}
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{TriggerButton}</DialogTrigger>
      <DialogContent
        className={cn(
          "max-w-2xl rounded-2xl border bg-background/90 backdrop-blur",
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0",
          "data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95 bg-white"
        )}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-600 text-white">
              <HiOutlineQuestionMarkCircle aria-hidden="true" />
            </span>
            {title}
          </DialogTitle>
          {description ? (
            <DialogDescription>{description}</DialogDescription>
          ) : null}
        </DialogHeader>

        <div className="mt-2">{children}</div>
      </DialogContent>
    </Dialog>
  );
});
