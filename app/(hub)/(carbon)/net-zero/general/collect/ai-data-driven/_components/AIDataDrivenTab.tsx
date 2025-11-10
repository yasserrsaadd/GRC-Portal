"use client";

import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAiDataDrivenStore } from "@/lib/stores/useAiDataDrivenStore";
import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiUpload } from "react-icons/fi";
import AIDataDrivenTable from "./AIDataDrivenTable";
import ShowUploadedFiles from "./ShowUploadedFiles";

interface AIDataDrivenTabProps {
  activeTab: string; // Keep prop for potential future use
}

export default function AIDataDrivenTab({ activeTab }: AIDataDrivenTabProps) {
  const { t } = useTranslation();
const { uploadLoading, handleUploadData } = useAiDataDrivenStore();
const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const onExtractClick = async () => {
    try {
      await handleUploadData(files);
      setFiles([]); // Only clear files after successful upload
    } catch (error) {
      console.error('Upload failed:', error);
      // Don't clear files on failure so user can retry
    }
  };

  const handleRemove = (indexToRemove: number) => {
    setFiles((prevFiles) =>
      prevFiles.filter((_, idx) => idx !== indexToRemove)
    );
  };

  return (
    <div>
      <div className="bg-white dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] rounded-lg p-5">
        <div className="md:flex justify-between items-center mb-4">
          <p className="font-semibold text-[16px] leading-[24px] dark:text-[var(--text-primary)] Fill-the-Ai-Template">
            <span className="text-primary capitalize me-1">
              {t("step1 :")}
            </span>
            {t(
              "Add data in the template, save the file, and upload the template."
            )}
          </p>
          <div className="flex gap-4 items-center mt-5 md:mt-0">
            <Input
              type="file"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
              multiple
              accept=".pdf"
            />

            <ShowUploadedFiles
              files={files}
              handleRemove={handleRemove}
            />

            <Button
              onClick={triggerFileInput}
              className="flex Upload-the-AIData-Template items-center justify-center gap-4 p-2 px-5 text-white shadow-md bg-primary rounded-lg"
            >
              <FiUpload />
              <span className="text-nowrap">{t("Upload Data")}</span>
            </Button>
          </div>
        </div>
        <hr className="h-[2px] bg-gray-300 mx-auto" />
        <div className="mt-4 flex justify-end w-full">
          <Button
            onClick={onExtractClick}
            disabled={uploadLoading || files.length === 0}
            className="px-8 text-lg text-white shadow-md bg-primary rounded-md disabled:cursor-not-allowed"
          >
            {uploadLoading && <Spinner />}
            <span>{t("Extract")}</span>
          </Button>
        </div>
      </div>
      <div className="w-full">
        <AIDataDrivenTable />
      </div>
    </div>
  );
}
