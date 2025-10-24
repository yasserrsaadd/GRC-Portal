"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CircleQuestionMark , Loader2 } from "lucide-react";
import { useState } from "react";

interface ClassificationField {
  id: number;
  name: string;
  enabled: boolean;
  values: string;
  examples: string;
}

export default function ConfigureFieldsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [fields, setFields] = useState<ClassificationField[]>([
    {
      id: 1,
      name: "Process",
      enabled: true,
      values: "Procurement\nFinance\nHR\nIT Security\nESG Reporting\nOperations",
      examples: "Examples: Process, Function, Activity Type",
    },
    {
      id: 2,
      name: "Business Unit",
      enabled: true,
      values: "Supply Chain\nCorporate\nTechnology\nFinance\nOperations",
      examples: "Examples: Business Unit, Division, Segment",
    },
    {
      id: 3,
      name: "Location",
      enabled: true,
      values: "Global\nHQ - London\nAll Locations\nNorth America\nEMEA\nAPAC",
      examples: "Examples: Location, Region, Country",
    },
    {
      id: 4,
      name: "Department",
      enabled: true,
      values: "Procurement\nSustainability\nFinance\nLegal\nIT",
      examples: "Examples: Department, Team, Product Line",
    },
  ]);

  const handleFieldNameChange = (fieldId: number, newName: string) => {
    setFields(
      fields.map((field) =>
        field.id === fieldId ? { ...field, name: newName } : field
      )
    );
  };

  const handleValuesChange = (fieldId: number, newValues: string) => {
    setFields(
      fields.map((field) =>
        field.id === fieldId ? { ...field, values: newValues } : field
      )
    );
  };

  const handleToggleField = (fieldId: number) => {
    setFields(
      fields.map((field) =>
        field.id === fieldId ? { ...field, enabled: !field.enabled } : field
      )
    );
  };

  const handleSave = async () => {
    setIsSaving(true);

    try {
      console.log("Saving fields:", fields);

      // TODO: Add your API call here to save the configuration
      // await saveConfiguration(fields);

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Send message via BroadcastChannel
      const channel = new BroadcastChannel("audit-universe-config");

      // First, tell parent to focus itself
      channel.postMessage({
        type: "FOCUS_PARENT"
      });

      // Then send the configuration data
      channel.postMessage({
        type: "CONFIGURATION_SAVED",
        fields
      });

      channel.close();

      // Close the window after a short delay to ensure messages are sent
      setTimeout(() => {
        window.close();
      }, 150);
    } catch (error) {
      console.error("Error saving configuration:", error);
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    // Tell parent to focus itself before closing
    const channel = new BroadcastChannel("audit-universe-config");
    channel.postMessage({
      type: "FOCUS_PARENT"
    });
    channel.close();

    // Close the window after a short delay
    setTimeout(() => {
      window.close();
    }, 100);
  };

  const getDropdownOptions = (values: string): string[] => {
    return values
      .split("\n")
      .map((v) => v.trim())
      .filter((v) => v.length > 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#1e1e1e] p-8">
      <div className="max-w-5xl mx-auto">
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
        </div>

        {/* Info Box */}
        <Card className="mb-6 bg-[#e6f3f4] dark:bg-teal-900/20 border-none">
          <div className="p-4">
            <div className="flex items-start gap-3">
              <CircleQuestionMark className="h-5 w-5 text-teal-600 dark:text-teal-400 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-teal-900 dark:text-teal-100 mb-2">
                  How This Works:
                </h3>
                <ul className="space-y-1.5 text-sm text-teal-800 dark:text-teal-200">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 dark:text-teal-400 mt-0.5">●</span>
                    <span>Define up to 4 classification fields that match your organization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 dark:text-teal-400 mt-0.5">●</span>
                    <span>Enter possible values for each field (these become dropdown options)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 dark:text-teal-400 mt-0.5">●</span>
                    <span>Fields are immediately applied to the Audit Universe table and Add Entity form</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 dark:text-teal-400 mt-0.5">●</span>
                    <span>Disable fields you don&apos;t need - they&apos;ll be hidden everywhere</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        {/* Main Content */}
        <div className="space-y-4">
          {/* Fields Configuration */}
          {fields.map((field) => (
            <Card
              key={field.id}
              className="p-6 bg-white dark:bg-[#2d2d2d] border-gray-200 dark:border-gray-700"
            >
              {/* Header with Number Icon and Enable Checkbox */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-cyan-600 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-md">
                    {field.id}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                      Classification Field {field.id}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {field.examples}
                    </p>
                  </div>
                </div>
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
                        className="w-full min-h-[200px] font-mono text-sm"
                        rows={8}
                      />
                    </div>
                  </div>

                  {/* Right Column - Preview */}
                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Preview: Dropdown Options
                    </Label>
                    <Card className="p-4 bg-white min-h-72 border-2 border-teal-100 rounded-lg">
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
          ))}
        </div>

        {/* Configuration Impact */}
        <Card className="mt-6 p-5 bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800">
          <div className="flex items-start gap-3">
            <div>
              <h3 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
                ⚙️ Configuration Impact
              </h3>
              <ul className="space-y-1.5 text-sm text-yellow-800 dark:text-yellow-200">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 dark:text-yellow-400 mt-0.5">●</span>
                  <span>
                    <strong>Table columns will show:</strong> Process, Business Unit, Location, Department
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 dark:text-yellow-400 mt-0.5">●</span>
                  <span>
                    <strong>Add Entity form</strong> will include these fields as dropdowns
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 dark:text-yellow-400 mt-0.5">●</span>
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
            disabled={isSaving}
            className="bg-teal-600 hover:bg-teal-700 text-white px-6"
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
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