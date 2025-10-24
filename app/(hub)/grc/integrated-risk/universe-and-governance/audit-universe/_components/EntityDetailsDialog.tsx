"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { AuditEntity } from "./types";

interface EntityDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entity: AuditEntity | null;
  onEdit?: () => void;
  onCreateAudit?: () => void;
}

const RISK_LEVEL_COLORS = {
  CRITICAL: "bg-red-50 text-red-600 border-red-200",
  HIGH: "bg-orange-50 text-orange-600 border-orange-200",
  MEDIUM: "bg-yellow-50 text-yellow-600 border-yellow-200",
  LOW: "bg-blue-50 text-blue-600 border-blue-200",
};

const COVERAGE_STATUS_COLORS = {
  overdue: "bg-red-50 text-red-600 border-red-200",
  "due-soon": "bg-orange-50 text-orange-600 border-orange-200",
  scheduled: "bg-blue-50 text-blue-600 border-blue-200",
  "on-track": "bg-green-50 text-green-600 border-green-200",
  "never-audited": "bg-gray-50 text-gray-600 border-gray-200",
};

export function EntityDetailsDialog({
  open,
  onOpenChange,
  entity,
  onEdit,
  onCreateAudit,
}: EntityDetailsDialogProps) {
  if (!entity) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 bg-[#FFFFFF]">
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl font-bold">
                {entity.entity}
              </DialogTitle>
              <p className="text-sm text-gray-600 mt-1">
                End-to-end process for ensuring supplier compliance with labor rights, environmental standards, and ethical business practices.
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={() => onOpenChange(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Classification Section */}
          <div className="bg-gray-50 rounded-lg p-5">
            <h3 className="text-lg font-semibold text-teal-600 mb-4">
              Classification
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Process</span>
                <span className="text-sm font-medium text-gray-900">
                  {entity.process}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Business Unit</span>
                <span className="text-sm font-medium text-gray-900">
                  {entity.businessUnit}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Location</span>
                <span className="text-sm font-medium text-gray-900">
                  {entity.location}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Department</span>
                <span className="text-sm font-medium text-gray-900">
                  {entity.process}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Entity Owner</span>
                <span className="text-sm font-medium text-gray-900">
                  Jane Doe, Compliance Manager
                </span>
              </div>
            </div>
          </div>

          {/* Linked Risks Section */}
          <div>
            <h3 className="text-lg font-semibold text-teal-600 mb-4">
              Linked Risks
            </h3>
            <div className="space-y-3">
              {entity.linkedRisks.map((riskId, index) => {
                // Mock risk data - you can replace with actual data
                const riskData = {
                  name:
                    riskId === "IM055"
                      ? "Supplier Labor Rights Violation"
                      : riskId === "IM056"
                        ? "Supply Chain Disruption"
                        : "Risk Name",
                  level: entity.riskLevel,
                };

                return (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-gray-900 bg-teal-50 px-3 py-1 rounded">
                        {riskId}
                      </span>
                      <span className="text-sm text-gray-700">
                        {riskData.name}
                      </span>
                    </div>
                    <Badge
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${RISK_LEVEL_COLORS[riskData.level]
                        }`}
                    >
                      {riskData.level === "CRITICAL"
                        ? "Critical"
                        : riskData.level === "HIGH"
                          ? "High"
                          : riskData.level === "MEDIUM"
                            ? "Medium"
                            : "Low"}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Audit Coverage Section */}
          <div className="bg-gray-50 rounded-lg p-5">
            <h3 className="text-lg font-semibold text-teal-600 mb-4">
              Audit Coverage
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Audit Frequency</span>
                <span className="text-sm font-medium text-gray-900">
                  Annual
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Coverage Status</span>
                <Badge
                  className={`px-3 py-1 rounded-full text-xs font-medium border ${COVERAGE_STATUS_COLORS[entity.coverageStatus]
                    }`}
                >
                  {entity.coverageStatus === "overdue"
                    ? "Overdue"
                    : entity.coverageStatus === "due-soon"
                      ? "Due Soon"
                      : entity.coverageStatus === "scheduled"
                        ? "Scheduled"
                        : entity.coverageStatus === "on-track"
                          ? "On Track"
                          : "Never Audited"}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Last Audit</span>
                <span className="text-sm font-medium text-gray-900">
                  {entity.lastAudit}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Next Due</span>
                <span className="text-sm font-medium text-gray-900">
                  {entity.nextDue}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 flex items-center justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={onEdit}
              className="px-6"
            >
              ✏️ Edit
            </Button>
            <Button
              onClick={onCreateAudit}
              className="px-6 bg-teal-600 hover:bg-teal-700 text-white"
            >
              📋 Create Audit
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
