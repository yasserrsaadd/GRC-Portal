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

type AnalysisRow = {
  id: string;
  type: string;
  description: string;
};

const ANALYSIS_TYPES = ["Root Cause", "Success Cause", "Other"];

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
            value={row.type}
            onValueChange={(value) => onChange(row.id, "type", value)}
          >
            <SelectTrigger className="w-full bg-section border border-strong">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent className="bg-page border border-strong">
              {ANALYSIS_TYPES.map((type) => (
                <SelectItem key={type} value={type} className="bg-page">
                  {type}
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

export default function RcaForm() {
  const [rows, setRows] = useState<AnalysisRow[]>([
    { id: "1", type: "Root Cause", description: "" },
    { id: "2", type: "Success Cause", description: "" },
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
      { id: Date.now().toString(), type: "", description: "" },
    ]);
  };

  const handleSubmit = () => {
    console.log("RCA Data:", rows);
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
