"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";
import { useState } from "react";

interface LinkedRisk {
  id: string;
  name: string;
  level: "Critical" | "High" | "Medium" | "Low";
}

interface AddEntityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddEntity?: (entity: any) => void;
}

const MOCK_RISKS: LinkedRisk[] = [
  { id: "IM055", name: "Supplier Labor Rights Violation", level: "Critical" },
  { id: "IM056", name: "Unauthorized User Access", level: "Critical" },
  { id: "IM057", name: "Carbon Reporting Inaccuracy", level: "Medium" },
  { id: "IM058", name: "Data Privacy Breach", level: "High" },
  { id: "IM059", name: "Financial Reporting Error", level: "High" },
];

const RISK_LEVEL_COLORS = {
  Critical: "bg-red-50 text-red-600 border-red-200",
  High: "bg-orange-50 text-orange-600 border-orange-200",
  Medium: "bg-yellow-50 text-yellow-600 border-yellow-200",
  Low: "bg-blue-50 text-blue-600 border-blue-200",
};

export function AddEntityDialog({
  open,
  onOpenChange,
  onAddEntity,
}: AddEntityDialogProps) {
  const [entityName, setEntityName] = useState("");
  const [process, setProcess] = useState("");
  const [businessUnit, setBusinessUnit] = useState("");
  const [owner, setOwner] = useState("");
  const [auditFrequency, setAuditFrequency] = useState("");
  const [selectedRisks, setSelectedRisks] = useState<string[]>([]);

  const handleRiskToggle = (riskId: string) => {
    setSelectedRisks((prev) =>
      prev.includes(riskId)
        ? prev.filter((id) => id !== riskId)
        : [...prev, riskId]
    );
  };

  const handleAddEntity = () => {
    const newEntity = {
      entityName,
      process,
      businessUnit,
      owner,
      auditFrequency,
      linkedRisks: selectedRisks,
    };
    onAddEntity?.(newEntity);
    handleClose();
  };

  const handleClose = () => {
    setEntityName("");
    setProcess("");
    setBusinessUnit("");
    setOwner("");
    setAuditFrequency("");
    setSelectedRisks([]);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 bg-[#FFFFFF]">
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold">
              Add Auditable Entity
            </DialogTitle>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Entity Name */}
          <div className="space-y-2">
            <Label htmlFor="entity-name" className="text-sm font-medium">
              Entity Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="entity-name"
              placeholder="e.g., Supplier Compliance Process"
              value={entityName}
              onChange={(e) => setEntityName(e.target.value)}
              className="bg-gray-50"
            />
          </div>

          {/* Process & Business Unit */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="process" className="text-sm font-medium">
                Process <span className="text-red-500">*</span>
              </Label>
              <Select value={process} onValueChange={setProcess}>
                <SelectTrigger id="process" className="bg-gray-50">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="procurement">Procurement</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="hr">Human Resources</SelectItem>
                  <SelectItem value="it">IT Operations</SelectItem>
                  <SelectItem value="compliance">Compliance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="business-unit" className="text-sm font-medium">
                Business Unit <span className="text-red-500">*</span>
              </Label>
              <Select value={businessUnit} onValueChange={setBusinessUnit}>
                <SelectTrigger id="business-unit" className="bg-gray-50">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="operations">Operations</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="supply-chain">Supply Chain</SelectItem>
                  <SelectItem value="it">IT</SelectItem>
                  <SelectItem value="hr">HR</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Owner & Audit Frequency */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="owner" className="text-sm font-medium">
                Owner
              </Label>
              <Input
                id="owner"
                placeholder="e.g., Jane Doe"
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                className="bg-gray-50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="audit-frequency" className="text-sm font-medium">
                Audit Frequency <span className="text-red-500">*</span>
              </Label>
              <Select value={auditFrequency} onValueChange={setAuditFrequency}>
                <SelectTrigger id="audit-frequency" className="bg-gray-50">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="semi-annual">Semi-Annual</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                  <SelectItem value="biennial">Biennial</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Linked Risks */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Linked Risks <span className="text-red-500">*</span>
            </Label>
            <div className="space-y-2">
              {MOCK_RISKS.map((risk) => {
                const isSelected = selectedRisks.includes(risk.id);
                return (
                  <div
                    key={risk.id}
                    onClick={() => handleRiskToggle(risk.id)}
                    className={`
                      flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all
                      ${isSelected
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                      }
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`
                          w-5 h-5 rounded border-2 flex items-center justify-center transition-all
                          ${isSelected
                            ? "bg-teal-500 border-teal-500"
                            : "border-gray-300 bg-white"
                          }
                        `}
                      >
                        {isSelected && (
                          <svg
                            className="w-3 h-3 text-white"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="3"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {risk.id}
                        </div>
                        <div className="text-sm text-gray-600">{risk.name}</div>
                      </div>
                    </div>
                    <span
                      className={`
                        px-3 py-1 rounded-full text-xs font-medium border
                        ${RISK_LEVEL_COLORS[risk.level]}
                      `}
                    >
                      {risk.level}
                    </span>
                  </div>
                );
              })}
            </div>
            {selectedRisks.length > 0 && (
              <p className="text-sm text-teal-600 font-medium">
                {selectedRisks.length} risk(s) selected
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 flex items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={handleClose}
            className="px-6"
          >
            Cancel
          </Button>
          <Button
            onClick={handleAddEntity}
            disabled={
              !entityName ||
              !process ||
              !businessUnit ||
              !auditFrequency ||
              selectedRisks.length === 0
            }
            className="px-6 bg-teal-600 hover:bg-teal-700 text-white"
          >
            Add Entity
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
