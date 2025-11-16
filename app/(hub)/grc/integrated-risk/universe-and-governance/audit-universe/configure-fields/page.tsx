"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAlertActions } from '@/context/alert-context';
import Requests from "@/lib/api";
import { CircleQuestionMark, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AiFillSetting } from "react-icons/ai";
import { FaCircleCheck } from "react-icons/fa6";
import { LOADING_MESSAGES } from "../_components/constants";

interface ClassificationField {
  id: string;
  organizationId: number;
  name: string;
  enabled: boolean;
  options: string[];
  createdAt: string;
  updatedAt: string;
}

interface FieldDisplay extends ClassificationField {
  values: string;
  examples: string;
}

export default function ConfigureFieldsPage() {
  const { addAlert } = useAlertActions();
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [fields, setFields] = useState<FieldDisplay[]>([]);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Fetch configuration fields from API
  useEffect(() => {
    const fetchConfigs = async () => {
      try {
        setIsLoading(true);
        const response = await Requests.S3.getAllConfigs();

        // Transform API data to match display format
        const transformedFields: FieldDisplay[] = response.data.map((field: ClassificationField, index: number) => ({
          ...field,
          values: field.options.join('\n'),
          examples: `Examples: ${field.name}, Related ${field.name}s`,
        }));

        setFields(transformedFields);
      } catch (error) {
        console.error('Error fetching configuration fields:', error);
        // Keep empty array on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchConfigs();
  }, []);

  const handleFieldNameChange = useCallback((fieldId: string, newName: string) => {
    setFields(
      fields.map((field) =>
        field.id === fieldId ? { ...field, name: newName } : field
      )
    );
    setHasUnsavedChanges(true);
  }, [fields]);

  const handleValuesChange = useCallback((fieldId: string, newValues: string) => {
    setFields(
      fields.map((field) =>
        field.id === fieldId ? { ...field, values: newValues } : field
      )
    );
    setHasUnsavedChanges(true);
  }, [fields]);

  const handleToggleField = useCallback(async (fieldId: string) => {
    // Don't toggle new unsaved fields via API
    if (fieldId.startsWith('temp-')) {
      setFields(
        fields.map((field) =>
          field.id === fieldId ? { ...field, enabled: !field.enabled } : field
        )
      );
      return;
    }

    // Find the field to get current enabled state
    const field = fields.find(f => f.id === fieldId);
    if (!field) return;

    try {
      // Update via API immediately
      await Requests.S3.updateConfigField(fieldId, {
        name: field.name,
        options: field.values.split('\n').map(v => v.trim()).filter(v => v.length > 0),
        enabled: !field.enabled,
      });

      // Update local state
      setFields(
        fields.map((field) =>
          field.id === fieldId ? { ...field, enabled: !field.enabled } : field
        )
      );
    } catch (error) {
      console.error('Error toggling field:', error);
      addAlert({
        type: 'error',
        title: 'Update Error',
        description: `Failed to update field status: ${error}`,
        duration: 3000
      });
    }
  }, [fields]);

  const handleAddField = useCallback(() => {
    const newField: FieldDisplay = {
      id: `temp-${Date.now()}`, // Temporary ID for new field
      organizationId: 1,
      name: '',
      enabled: true,
      options: [],
      values: '',
      examples: 'Examples: New Field, Related Items',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setFields([...fields, newField]);
    setHasUnsavedChanges(true);
  }, [fields]);

  const handleRemoveField = useCallback(async (fieldId: string) => {
    if (fieldId.startsWith('temp-')) {
      // New field not yet saved, just remove from state
      setFields(fields.filter(field => field.id !== fieldId));
      // Check if there are other temp fields or changes
      const remainingTempFields = fields.filter(f => f.id.startsWith('temp-') && f.id !== fieldId);
      if (remainingTempFields.length === 0) {
        setHasUnsavedChanges(false);
      }
      return;
    }

    if (!confirm('Are you sure you want to delete this field? This action cannot be undone.')) {
      return;
    }

    try {
      await Requests.S3.deleteConfigField(fieldId);
      setFields(fields.filter(field => field.id !== fieldId));
      addAlert({
        type: 'success',
        title: 'Success',
        description: 'Field deleted successfully',
        duration: 3000
      });
    } catch (error) {
      console.error('Error deleting field:', error);
      addAlert({
        type: 'error',
        title: 'Delete Error',
        description: `Failed to delete field: ${error}`,
        duration: 3000
      });
    }
  }, [fields]);

  const handleSave = useCallback(async () => {
    setIsSaving(true);

    try {
      // Separate new fields from existing ones
      const newFields = fields.filter(f => f.id.startsWith('temp-'));
      const existingFields = fields.filter(f => !f.id.startsWith('temp-'));

      // Create new fields
      const createPromises = newFields.map((field) => {
        const createData = {
          name: field.name,
          options: field.values.split('\n').map(v => v.trim()).filter(v => v.length > 0),
          enabled: field.enabled,
        };
        return Requests.S3.createConfigField(createData);
      });

      // Update existing fields
      const updatePromises = existingFields.map((field) => {
        const updateData = {
          name: field.name,
          options: field.values.split('\n').map(v => v.trim()).filter(v => v.length > 0),
          enabled: field.enabled,
        };
        return Requests.S3.updateConfigField(field.id, updateData);
      });

      await Promise.all([...createPromises, ...updatePromises]);

      setHasUnsavedChanges(false);
      addAlert({
        type: 'success',
        title: 'Success',
        description: 'Configuration saved successfully',
        duration: 3000
      });
      // Navigate back to the parent page
      router.back();
    } catch (error) {
      console.error("Error saving configuration:", error);
      addAlert({
        type: 'error',
        title: 'Save Error',
        description: `Failed to save configuration: ${error}`,
        duration: 3000
      });
    } finally {
      setIsSaving(false);
    }
  }, [fields, router]);

  const handleCancel = useCallback(() => {
    // Navigate back to the parent page
    router.back();
  }, [router]);

  const getDropdownOptions = useCallback((values: string): string[] => {
    return values
      .split("\n")
      .map((v) => v.trim())
      .filter((v) => v.length > 0);
  }, []);

  return (
    <div className="bg-background p-8 mt-4 rounded-xl border border-border-main">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              Configure Classification Fields
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Customize fields to match your organization&apos;s structure
            </p>
          </div>
          <Button
            onClick={handleAddField}
            className="bg-teal-600 hover:bg-teal-700 text-white"
          >
            + Add Field
          </Button>
        </div>

        {/* Info Box */}
        <Card className="mb-6 bg-active-tabs border-none">
          <div className="p-4">
            <div className="flex items-start gap-3">
              <CircleQuestionMark className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-primary mb-2">
                  How This Works:
                </h3>
                <ul className="space-y-1.5 text-[#010D0E] font-medium dark:text-primary">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5"><FaCircleCheck /></span>
                    <span>Define classification fields that match your organization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5"><FaCircleCheck /></span>
                    <span>Enter possible values for each field (these become dropdown options)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5"><FaCircleCheck /></span>
                    <span>Fields are immediately applied to the Audit Universe table and Add Entity form</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5"><FaCircleCheck /></span>
                    <span>Disable fields you don&apos;t need - they&apos;ll be hidden everywhere</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        {/* Main Content */}
        <div className="space-y-4">
          {/* Loading State */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2 text-muted-foreground">{LOADING_MESSAGES.LOADING_CONFIG}</span>
            </div>
          ) : fields.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No configuration fields found.
            </div>
          ) : (
            /* Fields Configuration */
            fields.map((field, index) => (
              <Card
                key={field.id}
                className="p-6 bg-background border-primary"
              >
                {/* Header with Number Icon and Enable Checkbox */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-text mb-1">
                        Classification Field {index + 1}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {field.examples}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Enable
                      </Label>
                      <Checkbox
                        checked={field.enabled}
                        onCheckedChange={() => handleToggleField(field.id)}
                        className="w-5 h-5"
                      />
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveField(field.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                    >
                      Remove
                    </Button>
                  </div>
                </div>

                {field.enabled && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Left Column - Field Name and Available Values */}
                    <div className="space-y-4">
                      {/* Field Name */}
                      <div>
                        <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                          Field Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          value={field.name}
                          onChange={(e) =>
                            handleFieldNameChange(field.id, e.target.value)
                          }
                          placeholder="e.g., Process, Function, Activity Type"
                          className="w-full"
                        />
                        <p>This name appears as column header and form label</p>
                      </div>

                      {/* Available Values */}
                      <div>
                        <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                          Available Values <span className="text-red-500">*</span>
                        </Label>
                        <Textarea
                          value={field.values}
                          onChange={(e) =>
                            handleValuesChange(field.id, e.target.value)
                          }
                          placeholder="Enter one value per line&#10;Procurement&#10;Finance&#10;HR&#10;IT Security"
                          className="w-full min-h-[180px] overflow-y-auto font-mono text-sm"
                          rows={5}
                        />
                        <p>One value per line - these become dropdown options</p>
                      </div>
                    </div>

                    {/* Right Column - Preview */}
                    <div>
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                        Preview: Dropdown Options
                      </Label>
                      <Card className="p-4  min-h-72 border-2 border-primary rounded-lg">
                        <div className="flex flex-wrap gap-2">
                          {getDropdownOptions(field.values).length === 0 ? (
                            <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                              No values to preview yet
                            </p>
                          ) : (
                            getDropdownOptions(field.values).map((option, idx) => (
                              <Badge
                                key={idx}
                                className="px-3 py-1.5 bg-teal-50 text-teal-800 text-xs font-medium rounded-full border border-teal-200"
                              >
                                {option}
                              </Badge>
                            ))
                          )}
                        </div>
                      </Card>
                    </div>
                  </div>
                )}
              </Card>
            ))
          )}
        </div>

        {/* Configuration Impact */}
        <Card className="mt-6 p-5 bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800">
          <div className="flex items-start gap-3">
            <div>
              <h3 className="font-semibold text-warning dark:text-yellow-100 mb-2">
                <AiFillSetting className="inline-block mr-1" /> Configuration Impact
              </h3>
              <ul className="space-y-1.5 text-sm text-yellow-800 dark:text-yellow-200">
                <li className="flex items-start gap-2">
                  <span className="text-warning dark:text-yellow-400 mt-0.5"><FaCircleCheck /></span>
                  <span>
                    <strong>Table columns will show:</strong> Process, Business Unit, Location, Department
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-warning dark:text-yellow-400 mt-0.5"><FaCircleCheck /></span>
                  <span>
                    <strong>Add Entity form</strong> will include these fields as dropdowns
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-warning dark:text-yellow-400 mt-0.5"><FaCircleCheck /></span>
                  <span>
                    <strong>Filters</strong> will be available for all enabled fields
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-8">
          <Button
            onClick={handleCancel}
            variant="outline"
            className="px-6"
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving || !hasUnsavedChanges}
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {LOADING_MESSAGES.SAVING}
              </>
            ) : (
              "Save Configuration"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}