"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import LastReviewDate from "./LastReviewDate";
import QualityChecklist from "./QualityChecklist";

export default function QualityAssuranceSection() {
  const [open, setOpen] = useState(true);

  return (
    <div className="border rounded-md">
      {/* Header */}
      <div
        className="flex items-center justify-between bg-gray-50 px-4 py-2 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-2">
          <input type="checkbox" defaultChecked />
          <span className="font-medium text-sm">
            Quality Assurance & Standards Compliance
          </span>
        </div>
        {open ? <FiChevronUp /> : <FiChevronDown />}
      </div>

      {/* Content */}
      {open && (
        <div className="p-4">
          <LastReviewDate />
          <QualityChecklist />
        </div>
      )}
    </div>
  );
}
