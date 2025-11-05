"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MdOutlineRemoveRedEye } from "react-icons/md";
// import { PDFViewer } from "@/components/common/pdf/PDFViewer";

interface ViewPDFProps {
  pdfUrl: string;
  btnStyle?: string;
  text?: string;
  disabled?: boolean;
}

export default function ViewPDF({
  pdfUrl,
  btnStyle,
  text = "View Report",
  disabled,
}: ViewPDFProps) {
  const { t } = useTranslation();
  const [opened, setOpened] = useState(false);
  // const [error, setError] = useState<Error | null>(null);

  return (
    <>
      <Button
        onClick={() => setOpened(true)}
        className={btnStyle || "border border-border-default flex items-center px-4 justify-center w-[195px] h-[56px] text-[17px] font-bold rounded-lg text-primary border-primary bg-background hover:text-primary-foreground hover:bg-primary"}
        disabled={disabled}
      >
        <span>{t(text)}</span>
        <span>
          <MdOutlineRemoveRedEye className="text-2xl ms-1" />
        </span>
      </Button>
      <Dialog open={opened} onOpenChange={setOpened}>
        <DialogContent className="max-w-[95vw] w-[95vw] h-[95vh] p-0">
          <DialogHeader className="px-6 py-4 border-b border-border-default">
            <DialogTitle>{t(text)}</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-hidden">
            {/* {error ? (
              <div className="flex flex-col items-center justify-center h-full p-6">
                <p className="text-destructive mb-4">
                  Failed to load PDF: {error.message}
                </p>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Download PDF instead
                </a>
              </div>
            ) : (
              <PDFViewer
                fileUrl={pdfUrl}
                fileName="report.pdf"
                height="100%"
                showToolbar={true}
                showDownload={true}
                showNavigation={true}
                showZoom={true}
                showPageCount={true}
                enableTextSelection={true}
                onLoadError={(err) => setError(err)}
              />
            )} */}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

