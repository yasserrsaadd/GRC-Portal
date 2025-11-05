"use client";

import React from "react";
import PopUpTable from "./PopUpTable";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AssetType, BatchDataSet, StatusMap } from "@/lib/types/collect.types";


interface BatchInputPopUpProps {
  opened: boolean;
  onClose: () => void;
  currentBatchId: string | undefined;
  data: BatchDataSet[] | undefined;
  assetTypeAll: AssetType[];
}

export default function BatchInputPopUp({
  opened,
  onClose,
  currentBatchId,
  data,
  assetTypeAll,
}: BatchInputPopUpProps) {
  // Status is defined here as it was in the original component.
  // It could also be passed down from BatchTable if it's identical.
  const Status: StatusMap = {
    key: {
      bg: "#ffffff",
      text: "#000000",
    },
    Pending: {
      bg: "#ffeecd",
      text: "#FFAB07",
    },
    Accepted: {
      bg: "#ccf2d7",
      text: "#01BD36",
    },
    Rejected: {
      bg: "#eecccc",
      text: "#AB0202",
    },
  };

  const CurrentRow =
    Array.isArray(data) && data?.filter((item) => currentBatchId === item.id);

  return (
    <Dialog open={opened} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-full w-full h-full max-h-screen flex flex-col dark:bg-[#2d2d2d]">
        <DialogHeader>
          <DialogTitle>Batch Input Details</DialogTitle>
        </DialogHeader>
        <div className="flex-grow overflow-y-auto">
            <PopUpTable
            data={CurrentRow}
            Status={Status}
            assetTypeAll={assetTypeAll}
            />
        </div>
      </DialogContent>
    </Dialog>
  );
}

