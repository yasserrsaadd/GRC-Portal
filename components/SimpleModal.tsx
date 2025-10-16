import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger
} from "@/components/ui/alert-dialog";
import type React from "react";
  
export function SimpleModal({
  children,
  Button,
  modalTitle,
}: {
  children: React.ReactNode;
    isOpen?: boolean;
    Button: React.ReactNode;
    modalTitle?: string;
}) {
  return (
    <AlertDialog >
      <AlertDialogTrigger asChild>
            {Button}
      </AlertDialogTrigger>
      <AlertDialogContent className='bg-inset border-strong p-2'>
      <AlertDialogTitle>
            {modalTitle}
      </AlertDialogTitle>
        {/* You can pass custom content as children */}
        {children}
        <AlertDialogFooter>
          <AlertDialogCancel className="border-strong">Cancel</AlertDialogCancel>
          {/* <AlertDialogAction>Continue</AlertDialogAction> */}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
  