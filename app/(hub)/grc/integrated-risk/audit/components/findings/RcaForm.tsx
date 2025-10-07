/* eslint-disable no-unused-vars */
"use client";

import React, { useState, memo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FiTrash2 } from "react-icons/fi";
import { useAlert } from "@/context/alert-context";

type AnalysisRow = {
  id: string;
  approach: string;
  description: string;
};

const ANALYSIS_APPROACHES = ["Root Cause", "Success Cause", '5-Whys', 'Fishbone', "Other"];

const AnalysisRowComponent = memo(
  ({
    row,
    onChange,
    onDelete,
  }: {
    row: AnalysisRow;
    onChange: (id: string, field: keyof AnalysisRow, value: string) => void;
    onDelete: (id: string) => void;
  }) => {
    return (
      <div className="flex items-start gap-3 w-full">
        {/* Delete Button */}
        <Button
          type="button"
          variant="ghost"
          className="mt-2 bg-error cursor-pointer"
          onClick={() => onDelete(row.id)}
        >
          <FiTrash2 className="h-5 w-5 text-white" />
        </Button>

        {/* Select */}
        <div className="w-1/3">
          <Select
            value={row.approach}
            onValueChange={(value) => onChange(row.id, "approach", value)}
          >
            <SelectTrigger className="w-full bg-section border border-strong">
              <SelectValue placeholder="Select approach" />
            </SelectTrigger>
            <SelectContent className="bg-page border border-strong">
              {ANALYSIS_APPROACHES.map((approach) => (
                <SelectItem key={approach} value={approach} className="bg-page">
                  {approach}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Textarea */}
        <div className="flex-1">
          <Textarea
            placeholder="Enter details..."
            value={row.description}
            onChange={(e) => onChange(row.id, "description", e.target.value)}
          />
        </div>
      </div>
    );
  }
);

AnalysisRowComponent.displayName = "AnalysisRowComponent";

export default function RcaForm({handleChangeApproach} : {handleChangeApproach: (data: AnalysisRow[]) => void}) {
  
  const { addAlert} = useAlert();
  
  const [rows, setRows] = useState<AnalysisRow[]>([
    { id: "1", approach: "Root Cause", description: "" },
    // { id: "2", approach: "Success Cause", description: "" },
  ]);

  const handleChange = useCallback(
    (id: string, field: keyof AnalysisRow, value: string) => {
      setRows((prev) =>
        prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
      );
    },
    []
  );

  const handleDelete = useCallback((id: string) => {
    setRows((prev) => {
      if (prev.length <= 2) return prev;
      return prev.filter((row) => row.id !== id);
    });
  }, []);

  const handleAdd = () => {
    setRows((prev) => [
      ...prev,
      { id: Date.now().toString(), approach: "", description: "" },
    ]);
  };

  const handleSubmit = () => {
    handleChangeApproach(rows);
    // Validate that all rows have a non-empty description
    const hasEmptyDescription = rows.some(row => !row.description.trim());
    if (hasEmptyDescription) {
      addAlert({
        title: "Please fill in the description for all analysis rows.",
        type: "error",
        duration: 4000,
      });
      return;
    }
    addAlert({
      title: "RCA saved successfully! you can close and continue.",
      type: "success",
      duration: 5000,
    });
  };

  return (
    <div className="flex flex-col gap-4 py-4">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleAdd}>
            + Add Analysis
          </Button>
          {/* <Button variant="default" size="sm" className="bg-teal-600">
            AI Suggest
          </Button> */}
        </div>
      </div>

      {/* Dynamic Rows */}
      <div className="flex flex-col gap-4">
        {rows.map((row) => (
          <AnalysisRowComponent
            key={row.id}
            row={row}
            onChange={handleChange}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="flex justify-end pt-4">
        <Button onClick={handleSubmit} className="bg-accent cursor-pointer text-white">
          Save RCA
        </Button>
      </div>
    </div>
  );
}
