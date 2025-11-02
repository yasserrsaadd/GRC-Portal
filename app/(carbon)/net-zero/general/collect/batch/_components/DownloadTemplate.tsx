"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { HiOutlineDocumentDownload } from "react-icons/hi";
import { toast } from "sonner";

// shadcn/ui components
import Loading from "@/components/Loading";
import { Button } from "@/components/ui/button";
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
import Requests from "@/lib/api";
import { cn } from "@/lib/utils";

const templateOptions = [
  "Refrigerants",
  "Heat_and_Steam",
  "Other_Stationary",
  "Purchased_Electricity",
  "Company_Vehicles_Distance_based",
  "Company_Vehicles_Fuel_based",
  "Natural_Gas",
  "Purchased_Goods_and_Services",
  "Capital_Goods", // Fixed typo
  "Business_Travel", // Fixed casing
];

export default function DownloadTemplate() {
  const { t } = useTranslation();
  const [SelectedTemplate, setSelectedTemplate] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  const downloadSelectedTemplate = async () => {
    if (!SelectedTemplate) return;

    setLoading(true);
    try {
      const { data } = await Requests.S2.get("/batch_inputs/get_template", {
        headers: {
          "template-name": SelectedTemplate,
        },
      });

      if (data.file_url) {
        const link = document.createElement("a");
        link.href = data.file_url;
        link.download = `${SelectedTemplate}.xlsx`; // Ensure .xlsx extension
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        toast.success("File downloaded successfully");
      } else {
        toast.error("File URL not found in response.");
      }
    } catch (error) {
      console.error(error);
      toast.error("File not downloaded successfully");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="md:flex items-center justify-between mb-3 dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
        <p className="font-semibold font-inter text-[16px] leading-[24px] capitalize Download-Batch-Template">
          <span className="text-primary capitalize me-1">
            {t("step1 :")}
          </span>
          {t(" Select a template and download it.")}
        </p>
        <div className="md:flex justify-center items-center 1/2 gap-5">
          <Select
            value={SelectedTemplate}
            onValueChange={(value) => setSelectedTemplate(value)}
          >
            <SelectTrigger className="md:me-10 w-60 md:w-72 mx-auto Select-Emission-Source dark:bg-[var(--bg-inset)] dark:text-white">
              <SelectValue placeholder="Select the template" />
            </SelectTrigger>
            <SelectContent className="dark:bg-[var(--bg-inset)]">
              {templateOptions.map((item) => (
                <SelectItem
                  key={item}
                  value={item}
                  className="dark:text-white"
                >
                  {item.replace(/_/g, " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <TooltipProvider>
            <Tooltip open={!SelectedTemplate ? true : false}>
              <TooltipTrigger asChild>
                <div
                  className={cn(
                    "mx-auto md:mx-0 mt-5 md:mt-0",
                    !SelectedTemplate && "cursor-not-allowed"
                  )}
                >
                  <Button
                    className={cn(
                      "Download-Empty-Template border-neutral-200 flex justify-center items-center rounded-xl shadow-md border-2",
                      !SelectedTemplate
                        ? "opacity-50 border-slate-800 text-slate-800"
                        : "border-secondary-300 text-white bg-secondary-300 hover:bg-secondary-300/90"
                    )}
                    onClick={downloadSelectedTemplate}
                    disabled={!SelectedTemplate || loading}
                  >
                    {loading ? (
                      <Loading />
                    ) : (
                      <>
                        <span>
                          <HiOutlineDocumentDownload size={20} />
                        </span>
                        <span className="font-bold ">{t("Download Template")}</span>
                      </>
                    )}
                  </Button>
                </div>
              </TooltipTrigger>
              {!SelectedTemplate && (
                <TooltipContent>
                  <span className="capitalize flex justify-center">
                    please Select Template first
                  </span>
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
      <hr className="h-[2px] bg-gray-300  mx-auto" />
    </>
  );
}
