import React from "react";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Mock ViewPDF component.
 * Opens the PDF URL in a new tab.
 * Uses shadcn/ui Button.
 */
interface ViewPDFProps {
  pdfUrl: string;
  btnStyle?: string; // Kept for compatibility, but shadcn is preferred
  text?: string;
}

const ViewPDF: React.FC<ViewPDFProps> = ({ pdfUrl, btnStyle, text }) => {
  const handleClick = () => {
    window.open(pdfUrl, "_blank", "noopener,noreferrer");
  };

  if (text) {
    return (
      <Button
        variant="link"
        className={btnStyle || "text-[#07838F] flex items-center gap-1 text-sm p-0 h-auto"}
        onClick={handleClick}
      >
        {text}
        <Eye className="h-4 w-4" />
      </Button>
    );
  }

  // Button-only version (from the table)
  return (
    <Button
      variant="default"
      size="sm"
      className={btnStyle || "bg-[#07838F] hover:bg-[#07838F]/90 text-white"}
      onClick={handleClick}
    >
      <Eye className="h-4 w-4" />
    </Button>
  );
};

export default ViewPDF;
