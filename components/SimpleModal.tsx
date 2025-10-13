import type React from "react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
  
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
      <AlertDialogContent className='bg-inset p-2'>
      <AlertDialogTitle>
            {modalTitle}
      </AlertDialogTitle>
        {/* You can pass custom content as children */}
        {children}
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          {/* <AlertDialogAction>Continue</AlertDialogAction> */}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
  