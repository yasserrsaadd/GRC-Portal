import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import type React from "react";
import { useState } from "react";
import { Button } from "./common";

export function SimpleModal({
  children,
  modalTitle,
  className,
  buttonName,
  leftIcon
  , aiDesign
}: {
  children: React.ReactNode;
  modalTitle?: string;
  className?: string;
  buttonName: React.ReactNode;
  leftIcon?: React.ReactNode;
  aiDesign?: boolean;
}) {
  const [open, setOpen] = useState(false);

  // Use controlled or uncontrolled open state

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        className={`${className ? className: ''} ${aiDesign ? 'py-2 text-white bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] hover:bg-[#e6f3f4] hover:text-white rounded-lg lg:min-w-[130px] flex justify-center items-center border-0' : ''} hover:bg-primary/10 flex gap-2`}
        onClick={() => setOpen(true)}
      >
       {leftIcon} {buttonName}
      </Button>
      <DialogContent
        className="bg-bg-1 border-border-strong p-2"
        style={{ maxHeight: "90vh", minWidth: '50%', overflowY: "auto" }}
      >
        <DialogTitle>
          {modalTitle && <DialogTitle>{modalTitle}</DialogTitle>}
        </DialogTitle>
        <DialogHeader>
          {modalTitle && <DialogTitle>{modalTitle}</DialogTitle>}
        </DialogHeader>
        {children}
        <DialogFooter>
          <DialogClose asChild>
            <button className="border border-strong px-4 py-2 rounded">Close</button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}