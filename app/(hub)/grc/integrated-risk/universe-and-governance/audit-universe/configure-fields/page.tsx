"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

interface ClassificationField {
  id: number;
  name: string;
  enabled: boolean;
  values: string;
  examples: string;
}

export default function ConfigureFieldsPage() {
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
      examples: "Examples: Department, Division, Unit",
    },
    {
      id: 3,
      name: "Location",
      enabled: true,
      values: "Global\nHQ - London\nAll Locations\nNorth America\nEMEA\nAPAC",
      examples: "Examples: Office, Region, Country",
    },
    {
      id: 4,
      name: "Risk Category",
      enabled: false,
      values: "",
      examples: "Examples: Operational, Financial, Strategic",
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

  const handleSave = () => {
    console.log("Saving fields:", fields);
    alert("Classification fields saved successfully!");
  };

  const handleCancel = () => {
    window.history.back();
  };

  const getDropdownOptions = (values: string): string[] => {
    return values
      .split("\n")
      .map((v) => v.trim())
      .filter((v) => v.length > 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#1e1e1e]">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white px-8 py-8">
        <h1 className="text-3xl font-bold mb-2">Configure Classification Fields</h1>
        <p className="text-teal-50 text-sm">
          Customize fields to match your organization structure
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Info Box */}
        <Card className="mb-8 p-5 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl">
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">i</span>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-3">
                How This Works:
              </h3>
              <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Define up to 4 classification fields that match your organization</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Enter possible values for each field to create dropdown options</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Fields are immediately applied to the table and forms</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Disable fields you do not need</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Fields Configuration */}
        <div className="space-y-6">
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

        {/* Action Button */}
        <div className="flex justify-end mt-8">
          <Button
            onClick={handleSave}
            className="bg-teal-600 hover:bg-teal-700 text-white px-6"
          >
            Save Configuration
          </Button>
        </div>
      </div>
    </div>
  );
}