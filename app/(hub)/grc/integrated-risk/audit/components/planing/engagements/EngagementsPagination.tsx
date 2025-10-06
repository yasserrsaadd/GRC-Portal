"use client";
import { Button } from "@/components/common";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export function EngagementsPagination() {
  return (
    <div className="flex justify-center items-center gap-2 mt-4">
      <Button variant="OUTLINEDd" size="icon">
        <FiChevronLeft className="h-4 w-4" />
      </Button>
      <Button className="bg-color-primary text-color-primary hover:opacity-90">1</Button>
      <Button variant="OUTLINEDd" size="icon">
        <FiChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
