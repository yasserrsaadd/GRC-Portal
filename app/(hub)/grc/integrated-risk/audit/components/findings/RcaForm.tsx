/* eslint-disable no-unused-vars */
"use client";

import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import { memo, useCallback, useState } from "react";
import { FiTrash2 } from "react-icons/fi";

// Replace approach and description with details
type AnalysisRow = {
  details: string;
  cause?: string;
};

const ANALYSIS_APPROACHES = ["Root Cause", "Success Cause", '5-Whys', 'Fishbone', "Other"];

const AnalysisRowComponent = memo(
  ({
    row,
    index,
    onChange,
    onDelete,
  }: {
    row: AnalysisRow;
    index: number;
    onChange: (index: number, field: keyof AnalysisRow, value: string) => void;
    onDelete: (index: number) => void;
  }) => {
    return (
      <div className="flex items-start gap-3 w-full">
        {/* Delete Button */}
        <Button
          type="button"
          variant="ghost"
          className="mt-2 bg-error cursor-pointer"
          onClick={() => onDelete(index)}
        >
          <FiTrash2 className="h-5 w-5 text-white" />
        </Button>

        {/* Select */}
        <div className="w-1/3">
          <Select
            value={
              (() => {
                // Try to extract approach from details if possible, else empty
                const found = ANALYSIS_APPROACHES.find((a) =>
                  row.details?.startsWith(a + ":")
                );
                return found || "";
              })()
            }
            onValueChange={(value) => {
              // When approach changes, update details prefix
              const currentDetails = row.details || "";
              const rest =
                ANALYSIS_APPROACHES.map((a) => a + ":").find((prefix) =>
                  currentDetails.startsWith(prefix)
                )
                  ? currentDetails.replace(
                      /^[^:]+:/,
                      value ? value + ":" : ""
                    )
                  : value
                  ? value + ": " + currentDetails
                  : currentDetails;
              onChange(index, "details", rest);
            }}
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
            value={row.details}
            onChange={(e) => onChange(index, "details", e.target.value)}
          />
        </div>
      </div>
    );
  }
);

AnalysisRowComponent.displayName = "AnalysisRowComponent";

interface RcaFormProps {
  handleChangeApproach: (data: AnalysisRow[]) => void;
  related_mitigation?: string;
  gap_dentified?: string;
  status?: string;
  due_date?: string;
  recommendations?: string;
}

export default function RcaForm({
  handleChangeApproach,
  related_mitigation,
  gap_dentified,
  status,
  due_date,
  recommendations,
}: RcaFormProps) {
  const { addAlert } = useAlert();

  const [loading, setLoading] = useState(false);

  const [rows, setRows] = useState<AnalysisRow[]>([
    { cause: "", details: "" },
  ]);

  const generateRCAData = async () => {
    setLoading(true);
    const payload = {
      processor: "rca",
      resources: {
        related_mitigation: related_mitigation || "",
        gap_dentified: gap_dentified || "",
        status: status || "",
        due_date: due_date || "",
        recommendations: recommendations || "",
        management_actions: "",
      },
    };
    try {
      const res = await Requests.GenAI.generateRCA(payload);
      // Map AI response to new structure if needed
      if (Array.isArray(res.ai_response.items)) {
        setRows(
          res.ai_response.items.map((item: any) => ({
            cause: item.cause || "",
            details: item.details || "",
          }))
        );
      } else {
        setRows([]);
      }
    } catch (er) {
      console.log("🚀 ~ aiFunc ~ er:", er);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = useCallback(
    (index: number, field: keyof AnalysisRow, value: string) => {
      setRows((prev) =>
        prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
      );
    },
    []
  );

  const handleDelete = useCallback((index: number) => {
    setRows((prev) => {
      if (prev.length <= 2) return prev;
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  const handleAdd = () => {
    setRows((prev) => [...prev, { details: "", cause: "" }]);
  };

  const handleSubmit = () => {
    handleChangeApproach(rows);
    // Validate that all rows have a non-empty details
    const hasEmptyDetails = rows.some((row) => !row.details.trim());
    if (hasEmptyDetails) {
      addAlert({
        title: "Please fill in the details for all analysis rows.",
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
          <Button
            variant="outline"
            size="sm"
            className="bg-accent"
            onClick={handleAdd}
          >
            + Add Analysis
          </Button>
          <Button
            onClick={generateRCAData}
            color="var(--primary)"
            className="flex items-center bg-accent"
          >
            AI Suggest {loading && <LoadingSpinner />}
          </Button>
        </div>
      </div>

      {/* Dynamic Rows */}
      <div className="flex flex-col gap-4">
        {rows.map((row, idx) => (
          <AnalysisRowComponent
            key={idx}
            row={row}
            index={idx}
            onChange={handleChange}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="flex justify-end pt-4">
        <Button
          onClick={handleSubmit}
          className="bg-accent cursor-pointer text-white"
        >
          Save RCA
        </Button>
      </div>
    </div>
  );
}
