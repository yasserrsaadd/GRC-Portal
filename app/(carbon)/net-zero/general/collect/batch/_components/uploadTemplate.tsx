"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IoMdClose } from "react-icons/io";
import { LuCopyCheck } from "react-icons/lu";
import { PiExportLight } from "react-icons/pi";
import { toast } from "sonner";

// Shadcn UI Components
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { AllItemSpecificities, AssetType } from "@/lib/types/collect.types";
import { cn } from "@/lib/utils";

// Shared Types

interface UploadTemplateProps {
  assetTypeAll: AssetType[];
  getTableData: (type: string) => void;
  allItemSpecificities: AllItemSpecificities;
}

export default function UploadTemplate({
  assetTypeAll,
  getTableData,
  allItemSpecificities,
}: UploadTemplateProps) {
  const { t } = useTranslation();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [evidence, setEvidence] = useState<File[]>([]);
  const [selectedAssetType, setSelectedAssetType] = useState<string | undefined>();
  const [selectedLocation, setSelectedLocation] = useState<string | undefined>();
  const [selectedSourcePhysical, setSelectedSourcePhysical] = useState<
    string | undefined
  >();
  const [selectedSourceService, setSelectedSourceService] = useState<
    string | undefined
  >();

  const handleRemoveEvidence = (indexToRemove: number) => {
    setEvidence((prevEvidence) =>
      prevEvidence.filter((_, idx) => idx !== indexToRemove)
    );
  };

  const storeFilledTemplate = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("batch_file", file);
    evidence.forEach((evidenceFile) => {
      formData.append("evidence_files", evidenceFile);
    });

    try {
      setLoading(true);
      // Submit FormData to your API endpoint
      await axios.post('/api/batch/upload', formData);
      // Inform user immediately on upload success
      toast.success("Batch input added successfully");
      // Attempt to refresh table, but don't fail the whole flow if this errors
      try {
        await getTableData("batch");
      } catch (refreshError) {
        console.error("Failed to refresh table after upload:", refreshError);
        toast.error("Upload succeeded but failed to refresh table. Please refresh manually.");
      }
      // Reset state after successful upload
      setFile(null);
      setEvidence([]);
      setSelectedAssetType(undefined);
      setSelectedLocation(undefined);
      setSelectedSourcePhysical(undefined);
      setSelectedSourceService(undefined);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!file) {
      setEvidence([]);
    }
  }, [file]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files ? e.target.files[0] : null);
  };

  const handleEvidenceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEvidence(e.target.files ? Array.from(e.target.files) : []);
  };

  const isStep2Complete = !!file;
  const isStep3Complete =
    selectedLocation && selectedSourcePhysical && selectedSourceService;

  return (
    <>
      {/* Step 2: Upload Template */}
      <div className="md:flex justify-between items-start mt-4">
        <p className="font-semibold Fill-Template text-[16px] leading-[24px] dark:text-white">
          <span className="text-primary capitalize me-1">
            {t("step2:")}
          </span>
          {t("Add data in the template, save the file, and upload the template.")}
        </p>

        <div>
          <div className="md:flex items-center gap-5">
            <Select
              value={selectedAssetType}
              onValueChange={(e) => {
                setSelectedAssetType(e);
                setFile(null);
                setEvidence([]);
              }}
            >
              <SelectTrigger className="md:me-10 w-60 md:w-72 mx-auto dark:bg-[var(--bg-inset)] dark:text-white">
                <SelectValue placeholder="Select the Asset Type" />
              </SelectTrigger>
              <SelectContent className="dark:bg-[var(--bg-inset)]">
                {assetTypeAll.map((item) => (
                  <SelectItem
                    key={item.id}
                    value={item.asset}
                    className="dark:text-white"
                  >
                    {item.asset}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <TooltipProvider>
              <Tooltip open={!selectedAssetType ? true : false}>
                <TooltipTrigger asChild>
                  <div
                    className={cn(
                      "mt-5 md:mt-0",
                      !selectedAssetType && "cursor-not-allowed"
                    )}
                  >
                    <Button
                      asChild
                      variant={!selectedAssetType ? "outline" : "default"}
                      disabled={!selectedAssetType}
                      className={cn(
                        "Upload-Completed-Template flex border-none bg-[var(--gray-800)] text-white items-center justify-center gap-4 p-5  shadow-md rounded-xl cursor-pointer",
                        !selectedAssetType
                          ? "opacity-50"
                          : "bg-secondary-300 text-white"
                      )}
                    >
                      <Label htmlFor="upload_File" className="cursor-pointer flex items-center gap-4">
                        <PiExportLight />
                        <span>{t("Upload Template")}</span>
                      </Label>
                    </Button>
                    <Input
                      id="upload_File"
                      type="file"
                      className="hidden"
                      onChange={handleFileChange}
                      accept=".xlsx,.xls"
                      disabled={!selectedAssetType}
                    />
                  </div>
                </TooltipTrigger>
                {!selectedAssetType && (
                  <TooltipContent>
                    <span className="capitalize flex justify-center">
                      Please select Asset Type first
                    </span>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          </div>

          {/* Upload Evidence */}
          <div className="mt-5 md:flex justify-end">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    className={cn(
                      "mt-5 md:mt-0",
                      !file && "cursor-not-allowed"
                    )}
                  >
                    <Button
                      asChild
                      variant={!file ? "outline" : "default"}
                      disabled={!file}
                      className={cn(
                        "flex items-center justify-center border-none bg-[var(--gray-800)] text-white gap-4 p-5 shadow-md rounded-xl cursor-pointer",
                        !file ? "opacity-50" : "bg-secondary-300 text-white"
                      )}
                    >
                      <Label htmlFor="upload_template" className="cursor-pointer flex items-center gap-4">
                        <PiExportLight />
                        <span>{t("Upload Evidence")}</span>
                      </Label>
                    </Button>
                    <Input
                      id="upload_template"
                      type="file"
                      className="hidden"
                      onChange={handleEvidenceChange}
                      disabled={!file}
                      multiple
                      accept=".pdf"
                    />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  {!file ? (
                    <span className="capitalize flex justify-center">
                      Please upload template first
                    </span>
                  ) : (
                    <span className="capitalize">
                      You can select multiple files by holding CTRL
                    </span>
                  )}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>

      {/* Uploaded Files Section */}
      {file && (
        <div className="md:flex justify-between items-center mt-5 md:mt-3">
          <div className="bg-[var(--bg-brand-light)] md:flex flex-col gap-5 p-5 rounded-lg md:w-1/2 dark:bg-[var(--bg-elevated)] dark:text-white">
            <div className="justify-between items-center w-full md:flex">
              <div>
                <h1 className="text-sm font-bold">{file?.name}</h1>
                <p className="font-medium text-sm text-primary">
                  Upload complete
                </p>
              </div>
              <Button
                variant="outline"
                className="bg-white  text-red-600 rounded-2xl hover:bg-white hover:text-red-600 mt-5 md:mt-0"
                onClick={() => {
                  setFile(null);
                  setEvidence([]);
                }}
              >
                Remove <IoMdClose className="text-neutral-700 ml-1" />
              </Button>
            </div>

            {evidence?.map((item, idx) => (
              <div
                className="mt-3 md:flex justify-between items-center w-full"
                key={idx}
              >
                <div>
                  <h1 className="text-sm font-bold">{item?.name}</h1>
                  <p className="font-medium text-sm text-primary">
                    Upload complete
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="bg-white text-red-600 rounded-2xl hover:bg-white hover:text-red-600 mt-5 md:mt-0"
                  onClick={() => handleRemoveEvidence(idx)}
                >
                  Remove <IoMdClose className="text-neutral-700 ml-1" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      <hr className="h-[2px] bg-gray-300 mx-auto mt-3" />

      {/* Step 3: Data Quality Assessment */}
      <div className="md:flex justify-between items-start mt-4">
        <p className="font-semibold text-[16px] leading-[24px] dark:text-white">
          <span className="text-primary capitalize me-1">
            {t("Step3 :")}
          </span>
          {t(
            "Add Location Specificity, Source Physical, Source Service for Data Quality Assessment."
          )}
        </p>
      </div>

      <div className="mt-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
          <div className="space-y-2">
            <Label htmlFor="location-specificity">Location Specificity</Label>
            <Select
              value={selectedLocation}
              onValueChange={setSelectedLocation}
            >
              <SelectTrigger
                id="location-specificity"
                className="dark:bg-[var(--bg-inset)] dark:text-white"
              >
                <SelectValue placeholder="Choose" />
              </SelectTrigger>
              <SelectContent className="dark:bg-[var(--bg-inset)]">
                {allItemSpecificities?.location_specificity?.map((item, i) => (
                  <SelectItem
                    key={i}
                    value={item.location}
                    className="dark:text-white"
                  >
                    {item.location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="source-physical">Source Physical</Label>
            <Select
              value={selectedSourcePhysical}
              onValueChange={setSelectedSourcePhysical}
            >
              <SelectTrigger
                id="source-physical"
                className="dark:bg-[var(--bg-inset)] dark:text-white"
              >
                <SelectValue placeholder="Choose" />
              </SelectTrigger>
              <SelectContent className="dark:bg-[var(--bg-inset)]">
                {allItemSpecificities?.source_physical?.map((item, i) => (
                  <SelectItem
                    key={i}
                    value={item.source}
                    className="dark:text-white"
                  >
                    {item.source}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="source-service">Source Service</Label>
            <Select
              value={selectedSourceService}
              onValueChange={setSelectedSourceService}
            >
              <SelectTrigger
                id="source-service"
                className="dark:bg-[var(--bg-inset)] dark:text-white"
              >
                <SelectValue placeholder="Choose" />
              </SelectTrigger>
              <SelectContent className="dark:bg-[var(--bg-inset)]">
                {allItemSpecificities?.source_service?.map((item, i) => (
                  <SelectItem
                    key={i}
                    value={item.source}
                    className="dark:text-white"
                  >
                    {item.source}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="md:flex justify-end items-center mt-5 md:mt-3">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div
                className={cn(
                  "mx-auto md:mx-0 mt-5 md:mt-0",
                  (!isStep2Complete || !isStep3Complete) && "cursor-not-allowed"
                )}
              >
                <Button
                  className={cn(
                    "px-[62px] flex justify-center gap-1 items-center rounded-xl shadow-md border-2 text-white",
                    !isStep2Complete || !isStep3Complete
                      ? "opacity-50 bg-slate-800 hover:bg-slate-800"
                      : "bg-primary hover:bg-primary/90"
                  )}
                  onClick={storeFilledTemplate}
                  disabled={!isStep2Complete || !isStep3Complete || loading}
                >
                  {loading ? (
                    <Spinner />
                  ) : (
                    <span className="flex items-center">
                      <LuCopyCheck className="me-1" />
                      {t("Submit Data")}
                    </span>
                  )}
                </Button>
              </div>
            </TooltipTrigger>
            {(!isStep2Complete || !isStep3Complete) && (
              <TooltipContent>
                <span className="capitalize flex justify-center">
                  Please finish{" "}
                  {!isStep2Complete && <span className="ms-1">step2</span>}
                  {!isStep3Complete && <span className="ms-1">step3</span>}
                </span>
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>
      </div>
    </>
  );
}

