"use client";
<<<<<<< HEAD

=======
>>>>>>> 06d1b579261b361d18687917c64c8f0f23aa3564
import { Button } from "@/components/common";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export function EngagementsPagination() {
  return (
    <div className="flex justify-center items-center gap-2 mt-4">
<<<<<<< HEAD
      <Button variant="OUTLINED" size="icon">
        <FiChevronLeft className="h-4 w-4" />
      </Button>
      <Button className="bg-color-primary text-color-primary hover:opacity-90">1</Button>
      <Button variant="OUTLINED" size="icon">
=======
      <Button variant="outlined" size="icon">
        <FiChevronLeft className="h-4 w-4" />
      </Button>
      <Button className="bg-color-primary text-color-primary hover:opacity-90">1</Button>
      <Button variant="outlined" size="icon">
>>>>>>> 06d1b579261b361d18687917c64c8f0f23aa3564
        <FiChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
