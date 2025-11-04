'use client';

import { useState } from "react";
import { TbMessage2Question } from "react-icons/tb";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function GuideModalButton({ buttonText, children }) {
  const [opened, setOpened] = useState(false);

  return (
    <Dialog open={opened} onOpenChange={setOpened}>
      <DialogTrigger asChild>
        <button className="bg-[#07838F1A] font-bold px-6 py-2 rounded-full flex items-center gap-3 hover:bg-[#07848f44] transition-all group">
          <span className="flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] group-hover:text-[#2C5A8C] transition-all">
            <TbMessage2Question size={22} color="#2C5A8C" />
            {buttonText}
          </span>
        </button>
      </DialogTrigger>

      <DialogContent className="!max-w-[55vw] max-h-[90vh] overflow-y-auto bg-white dark:bg-[#3d3d3d]">
        <DialogHeader>
          <DialogTitle className="font-semibold text-3xl">
            {buttonText}
          </DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
