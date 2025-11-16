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
import { useAlertActions } from '@/context/alert-context';
import Requests from "@/lib/api";
import { useCallback, useEffect, useState } from "react";
import { DEFAULT_COVERAGE_STATUS, ENTITY_ID_PADDING, ENTITY_ID_PREFIX, IMPACT_SCORES, LIKELIHOOD_SCORES, LOADING_MESSAGES, RISK_SCORE_THRESHOLDS } from "./constants";
import type { AuditEntity } from "./types";

interface ConfigField {
  id: string;
  name: string;
  options: string[];
  enabled: boolean;
}

interface LinkedRisk {
  id: string;
  riskTitle: string;
  riskDescription: string;
  riskCategory: string;
  riskLikelihood: string;
  riskImpact: string;
  status: string;
}

interface AddEntityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddEntity?: (entity: any) => void;
  onUpdateEntity?: (entity: any) => void;
  editMode?: boolean;
  entityToEdit?: AuditEntity | null;
  totalEntities?: number;
}

// Risk level colors based on likelihood + impact combination
const getRiskLevel = (likelihood: string, impact: string): string => {
  const likelihoodScore = LIKELIHOOD_SCORES[likelihood.toLowerCase() as keyof typeof LIKELIHOOD_SCORES] || 3;
  const impactScore = IMPACT_SCORES[impact.toLowerCase() as keyof typeof IMPACT_SCORES] || 3;
  const riskScore = likelihoodScore * impactScore;

  if (riskScore >= RISK_SCORE_THRESHOLDS.CRITICAL) return 'Critical';
  if (riskScore >= RISK_SCORE_THRESHOLDS.HIGH) return 'High';
  if (riskScore >= RISK_SCORE_THRESHOLDS.MEDIUM) return 'Medium';
  return 'Low';
};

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
  onUpdateEntity,
  editMode = false,
  entityToEdit,
  totalEntities = 0,
}: AddEntityDialogProps) {
  const { addAlert } = useAlertActions();

  const [entityName, setEntityName] = useState("");
  const [selectedRisks, setSelectedRisks] = useState<string[]>([]);
  const [coverageStatus, setCoverageStatus] = useState<"overdue" | "scheduled" | "on track" | "due soon" | "Never audited">(DEFAULT_COVERAGE_STATUS);
  const [isSaving, setIsSaving] = useState(false);

  // Dynamic fields from API
  const [configFields, setConfigFields] = useState<ConfigField[]>([]);
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [initialFieldValues, setInitialFieldValues] = useState<Record<string, string>>({});
  const [isLoadingFields, setIsLoadingFields] = useState(true);

  // Risks from API
  const [risks, setRisks] = useState<LinkedRisk[]>([]);
  const [isLoadingRisks, setIsLoadingRisks] = useState(true);

  // Fetch configuration fields from API
  useEffect(() => {
    const fetchConfigFields = async () => {
      try {
        setIsLoadingFields(true);
        const response = await Requests.S3.getAllConfigs();
        const enabledFields = response.data.filter((field: ConfigField) => field.enabled);
        setConfigFields(enabledFields);

        // Initialize field values
        const initialValues: Record<string, string> = {};
        enabledFields.forEach((field: ConfigField) => {
          initialValues[field.name] = '';
        });
        setFieldValues(initialValues);
      } catch (error) {
        console.error('Error fetching config fields:', error);
        setConfigFields([]);
      } finally {
        setIsLoadingFields(false);
      }
    };

    if (open) {
      fetchConfigFields();
    }
  }, [open]);

  // Fetch risks from API
  useEffect(() => {
    const fetchRisks = async () => {
      try {
        setIsLoadingRisks(true);
        const response = await Requests.S3.getRisksForSelection();
        setRisks(response.data || []);
      } catch (error) {
        console.error('Error fetching risks:', error);
        setRisks([]);
      } finally {
        setIsLoadingRisks(false);
      }
    };

    if (open) {
      fetchRisks();
    }
  }, [open]);

  // Populate form when editing
  useEffect(() => {
    if (editMode && entityToEdit && open && configFields.length > 0) {
      setEntityName(entityToEdit.entity);
      setSelectedRisks(entityToEdit.linkedRisks);
      setCoverageStatus(entityToEdit.coverageStatus || DEFAULT_COVERAGE_STATUS);

      // Set dynamic field values from entity's configuredFields
      const values: Record<string, string> = {};

      // If entityToEdit has configuredFields, use them
      if (entityToEdit.configuredFields) {
        Object.keys(entityToEdit.configuredFields).forEach(key => {
          values[key] = entityToEdit.configuredFields![key] || '';
        });
      } else {
        // Fallback: map from old structure if needed
        configFields.forEach(field => {
          const fieldName = field.name;
          // Try to match with entity properties (case-insensitive)
          const entityValue = (entityToEdit as any)[fieldName.toLowerCase().replace(/\s+/g, '')] || '';
          values[fieldName] = entityValue;
        });
      }

      setFieldValues(values);
      setInitialFieldValues(values); // Store initial values for comparison
    } else if (!open) {
      // Reset form when dialog closes
      setEntityName("");
      setSelectedRisks([]);
      setCoverageStatus(DEFAULT_COVERAGE_STATUS);
      setFieldValues({});
      setInitialFieldValues({});
    }
  }, [editMode, entityToEdit, open, configFields]);

  const handleRiskToggle = useCallback((riskId: string) => {
    setSelectedRisks((prev) =>
      prev.includes(riskId)
        ? prev.filter((id) => id !== riskId)
        : [...prev, riskId]
    );
  }, []);

  const handleSaveEntity = useCallback(async () => {
    if (!entityName.trim()) {
      addAlert({
        type: 'error',
        title: 'Validation Error',
        description: 'Please enter an entity name',
        duration: 3000
      });
      return;
    }

    setIsSaving(true);

    try {
      if (editMode && entityToEdit) {
        // Update existing entity
        const updateData: {
          entityName?: string;
          configuredFields?: Record<string, string>;
          linkedRisks?: string[];
          coverageStatus?: string;
        } = {};

        // Only send changed fields
        if (entityName !== entityToEdit.entity) {
          updateData.entityName = entityName.trim();
        }

        // Compare field values dynamically
        if (JSON.stringify(fieldValues) !== JSON.stringify(initialFieldValues)) {
          updateData.configuredFields = fieldValues;
        }

        if (JSON.stringify(selectedRisks) !== JSON.stringify(entityToEdit.linkedRisks)) {
          updateData.linkedRisks = selectedRisks;
        }

        if (coverageStatus !== entityToEdit.coverageStatus) {
          updateData.coverageStatus = coverageStatus;
        }

        // Call API to update entity
        await Requests.S3.updateAuditUniverse(entityToEdit.id, updateData);

        // Notify parent component
        onUpdateEntity?.({ ...updateData, id: entityToEdit.id });
      } else {
        // Create new entity
        // Generate sequential entityId (ENT-001, ENT-002, etc.)
        const nextNumber = (totalEntities + 1).toString().padStart(ENTITY_ID_PADDING, '0');
        const entityId = `${ENTITY_ID_PREFIX}${nextNumber}`;

        const entityData = {
          entityId,
          entityName: entityName.trim(),
          configuredFields: fieldValues,
          linkedRisks: selectedRisks,
          coverageStatus: coverageStatus,
        };

        // Call API to create entity
        const response = await Requests.S3.createAuditUniverse(entityData);

        // Notify parent component
        onAddEntity?.(response);
      }

      handleClose();
      addAlert({
        type: 'success',
        title: 'Success',
        description: editMode ? 'Entity updated successfully' : 'Entity added successfully',
        duration: 3000
      });
    } catch (error) {
      console.error('Error saving entity:', error);
      addAlert({
        type: 'error',
        title: editMode ? 'Update Error' : 'Add Error',
        description: `${editMode ? 'Failed to update entity' : 'Failed to add entity'}: ${error}`,
        duration: 3000
      });
    } finally {
      setIsSaving(false);
    }
  }, [entityName, fieldValues, initialFieldValues, selectedRisks, coverageStatus, editMode, entityToEdit, totalEntities, onUpdateEntity, onAddEntity]);

  const handleClose = useCallback(() => {
    setEntityName("");
    setFieldValues({});
    setInitialFieldValues({});
    setSelectedRisks([]);
    setCoverageStatus(DEFAULT_COVERAGE_STATUS);
    onOpenChange(false);
  }, [onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 bg-background border-border-main">
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border-main">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold">
              {editMode ? "Edit Auditable Entity" : "Add Auditable Entity"}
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
              className="bg-background border-border-main"
            />
          </div>

          {/* Dynamic Configuration Fields */}
          {isLoadingFields ? (
            <div className="text-center py-4 text-muted-foreground">
              {LOADING_MESSAGES.LOADING_FIELDS}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {configFields.map((field) => (
                <div key={field.id} className="space-y-2">
                  <Label htmlFor={field.id} className="text-sm font-medium">
                    {field.name}
                  </Label>
                  <Select
                    value={fieldValues[field.name] || ''}
                    onValueChange={(value) =>
                      setFieldValues(prev => ({ ...prev, [field.name]: value }))
                    }
                  >
                    <SelectTrigger id={field.id} className="bg-background w-full border-border-main">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent className="bg-background border-border-main">
                      {field.options.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          )}

          {/* Coverage Status */}
          <div className="space-y-2">
            <Label htmlFor="coverage-status" className="text-sm font-medium">
              Coverage Status
            </Label>
            <Select
              value={coverageStatus}
              onValueChange={(value: any) => setCoverageStatus(value)}
            >
              <SelectTrigger id="coverage-status" className="bg-background border-border-main">
                <SelectValue placeholder="Select status..." />
              </SelectTrigger>
              <SelectContent className="bg-background border-border-main">
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="on track">On Track</SelectItem>
                <SelectItem value="due soon">Due Soon</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="Never audited">Never Audited</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Linked Risks */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              Linked Risks
            </Label>
            {isLoadingRisks ? (
              <div className="text-center py-4 text-muted-foreground">
                {LOADING_MESSAGES.LOADING_RISKS}
              </div>
            ) : risks.length === 0 ? (
              <div className="text-center py-4 text-muted-foreground">
                No risks available
              </div>
            ) : (
              <div className="space-y-2">
                {risks.map((risk) => {
                  const isSelected = selectedRisks.includes(risk.id);
                  const riskLevel = getRiskLevel(risk.riskLikelihood, risk.riskImpact);
                  return (
                    <div
                      key={risk.id}
                      onClick={() => handleRiskToggle(risk.id)}
                      className={`
                      flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all
                      ${isSelected
                          ? "border-primary bg-active-tabs"
                          : "border-border-main bg-background hover:border-muted-foreground"
                        }
                    `}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`
                          w-5 h-5 rounded border-2 flex items-center justify-center transition-all
                          ${isSelected
                              ? "bg-primary border-primary"
                              : "border-border-main bg-background"
                            }
                        `}
                        >
                          {isSelected && (
                            <svg
                              className="w-3 h-3 text-text"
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
                          <div className="font-semibold text-muted-foreground">
                            {risk.riskTitle}
                          </div>
                          <div className="text-sm text-muted-foreground">{risk.riskDescription}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            Category: {risk.riskCategory}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span
                          className={`
                          px-3 py-1 rounded-full text-xs font-medium border
                          ${RISK_LEVEL_COLORS[riskLevel as keyof typeof RISK_LEVEL_COLORS]}
                        `}
                        >
                          {riskLevel}
                        </span>
                        <span className="text-xs text-muted-foreground capitalize">
                          {risk.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            {selectedRisks.length > 0 && (
              <p className="text-sm text-teal-600 font-medium">
                {selectedRisks.length} risk(s) selected
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border-main bg-background flex items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={handleClose}
            className="px-6 border-border-main"
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveEntity}
            disabled={!entityName.trim() || isSaving}
            className="px-6 bg-teal-600 hover:bg-teal-700 text-white"
          >
            {isSaving ? (
              <>
                <span className="inline-block animate-spin mr-2">⏳</span>
                {LOADING_MESSAGES.SAVING}
              </>
            ) : (
              editMode ? "Save Changes" : "Add Entity"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
