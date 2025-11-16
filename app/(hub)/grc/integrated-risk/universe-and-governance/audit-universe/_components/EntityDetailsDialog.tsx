"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { AuditEntity } from "./types";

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
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 bg-background">
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border-main">
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl font-bold">
                {entity.entity}
              </DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Entity ID: {entity.entityId}
              </p>
            </div>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="px-6 space-y-6">
          {/* Classification Section */}
          <div>
            <h3 className="text-lg font-semibold text-primary mb-4">
              Classification
            </h3>
            <div className="space-y-3">
              {/* Display dynamic configured fields if available */}
              {entity.configuredFields && Object.keys(entity.configuredFields).length > 0 ? (
                Object.entries(entity.configuredFields).map(([fieldName, fieldValue]) => (
                  <div key={fieldName} className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">{fieldName}</span>
                    <span className="text-sm text-muted-foreground">
                      {fieldValue || 'N/A'}
                    </span>
                  </div>
                ))
              ) : (
                // Fallback to static fields if configuredFields not available
                <>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Process</span>
                    <span className="text-sm text-muted-foreground">
                      {entity.process}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Business Unit</span>
                    <span className="text-sm  text-muted-foreground">
                      {entity.businessUnit}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Location</span>
                    <span className="text-sm text-muted-foreground">
                      {entity.location}
                    </span>
                  </div>
                  {entity.department && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-muted-foreground">Department</span>
                      <span className="text-sm text-muted-foreground">
                        {entity.department}
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Linked Risks Section */}
          <div>
            <h3 className="text-lg font-semibold text-primary mb-4">
              Linked Risks
            </h3>
            <div className="space-y-3">
              {entity.linkedRisks.length > 0 ? (
                entity.linkedRisks.map((riskId, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-background border border-border-main rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-foreground bg-accent px-3 py-1 rounded">
                        {riskId}
                      </span>
                    </div>
                    <Badge
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${RISK_LEVEL_COLORS[entity.riskLevel]}`}
                    >
                      {entity.riskLevel === "CRITICAL"
                        ? "Critical"
                        : entity.riskLevel === "HIGH"
                          ? "High"
                          : entity.riskLevel === "MEDIUM"
                            ? "Medium"
                            : "Low"}
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No linked risks found
                </p>
              )}
            </div>
          </div>

          {/* Audit Coverage Section */}
          <div>
            <h3 className="text-lg font-semibold text-primary mb-4">
              Audit Coverage
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Coverage Status</span>
                <Badge
                  className={`px-3 py-1 rounded-full text-xs font-medium border ${COVERAGE_STATUS_COLORS[entity.coverageStatus]}`}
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
                <span className="text-sm text-muted-foreground">Last Audit</span>
                <span className="text-sm font-medium text-foreground">
                  {entity.lastAudit}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Next Due</span>
                <span className="text-sm font-medium text-foreground">
                  {entity.nextDue}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border-main bg-muted flex items-center justify-between">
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
              className="px-6 bg-primary hover:bg-primary-hover text-primary-foreground"
            >
              📋 Create Audit
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
