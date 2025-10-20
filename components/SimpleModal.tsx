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

export function SimpleModal({
  children,
  Button,
  modalTitle,
  isOpen,
  onOpenChange,
}: {
  children: React.ReactNode;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  Button: React.ReactNode;
  modalTitle?: string;
}) {
  const [open, setOpen] = useState(false);

  // Use controlled or uncontrolled open state
  const dialogOpen = typeof isOpen === "boolean" ? isOpen : open;
  const handleOpenChange = onOpenChange ? onOpenChange : setOpen;

  return (
    <Dialog open={dialogOpen} onOpenChange={handleOpenChange}>
      <div onClick={() => handleOpenChange(true)} style={{ display: "inline-block" }}>
        {Button}
      </div>
      <DialogContent
        className="bg-page border-border-strong p-2"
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
            <button className="border border-strong px-4 py-2 rounded">Cancel</button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}