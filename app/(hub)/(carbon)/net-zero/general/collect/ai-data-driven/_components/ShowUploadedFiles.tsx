"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { IoMdClose } from "react-icons/io";
import { CgSandClock } from "react-icons/cg";
import ViewPDF from "./ViewPDF"; // Assuming ViewPDF is in the same directory
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ShowUploadedFilesProps {
  files: File[];
  handleRemove: (index: number) => void;
}

export default function ShowUploadedFiles({
  files,
  handleRemove,
}: ShowUploadedFilesProps) {
  const [opened, setOpened] = useState(false);

  // Create a URL for previewing the file
  const getFileUrl = (file: File) => {
    try {
      return URL.createObjectURL(file);
    } catch (error) {
      console.error("Error creating object URL:", error);
      return "";
    }
  };

  return (
    <Dialog open={opened} onOpenChange={setOpened}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          disabled={files.length === 0}
          className="px-4 py-[5px] rounded-lg text-[#00C0A9] border-2 border-[#00C0A9] hover:bg-[#00C0A9] hover:text-white flex items-center font-bold disabled:cursor-not-allowed"
        >
          <MdOutlineRemoveRedEye className="pr-2 w-fit text-xl" />
          <span>View</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Uploaded Files</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] p-1">
          <div className="space-y-4 pr-4">
            {files.length > 0 ? (
              files.map((file, idx) => (
                <div
                  key={idx}
                  className="mt-3 flex flex-col md:flex-row justify-between items-center w-full bg-[var(--bg-brand-light)] dark:bg-gray-800 p-4 rounded-lg"
                >
                  <h1 className="text-sm font-bold text-wrap md:max-w-[40%] break-words">
                    {file.name.length > 20
                      ? `${file.name.slice(0, 20)}...`
                      : file.name}
                  </h1>
                  <div className="flex gap-2 items-center md:mt-0 mt-4">
                    <ViewPDF
                      btnStyle="text-[#07838F] flex gap- items-center flex-row-reverse text-sm gap-1"
                      pdfUrl={getFileUrl(file)} // Use safe URL
                      text="View Report"
                    />

                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleRemove(idx)}
                    >
                      Remove <IoMdClose className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <h2 className="flex items-center justify-center gap-3 text-center py-12 text-2xl animate-pulse">
                <CgSandClock /> No files uploaded
              </h2>
            )}
          </div>
        </ScrollArea>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
