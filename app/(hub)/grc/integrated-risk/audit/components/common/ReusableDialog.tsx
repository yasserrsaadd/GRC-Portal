"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type DialogReusableProps = {
  title: string;
  trigger: ReactNode;
  children: ReactNode;
  showFooter?: boolean;
};

export default function ReusableDialog({
  title,
  trigger,
  children,
  showFooter = true,
}: DialogReusableProps) {
  return (
    <Dialog>
      {/* Trigger */}
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      {/* Content */}
      <DialogContent className="max-w-3xl bg-page max-h-[80%] overflow-y-scroll">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        {/* Children (form, content, anything) */}
        {children}

        {/* Footer (optional) */}
        {showFooter && (
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
