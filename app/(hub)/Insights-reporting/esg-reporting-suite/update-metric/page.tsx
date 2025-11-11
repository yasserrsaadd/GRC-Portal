"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAlertActions } from "@/context/alert-context";
import { ArrowLeft, CheckCircle, Upload, Users, XCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { TbFiles } from "react-icons/tb";
import { metricData } from "../_components/new-esg/_components/MetricData";

type MetricDetails = {
  id: string;
  title: string;
  category: string;
  unit: string;
  type: string;
  framework?: string[];
};

type MetricFormData = {
  metricValue: string;
  unitOfMeasure?: string;
  reportingPeriod: string;
  sourceSystem: string;
  notes: string;
  owner: string;
  reviewer: string;
  dueDate: string;
  supportingDocuments?: FileList;
};

export default function UpdateMetricPage() {
  const {addAlert} = useAlertActions();
  const searchParams = useSearchParams();
  const metricId = searchParams.get("metricId");

  const [metric, setMetric] = useState<MetricDetails | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<MetricFormData>({
    defaultValues: {
      metricValue: "",
      reportingPeriod: "2024",
      sourceSystem: "",
      notes: "",
      owner: "",
      reviewer: "",
      dueDate: "",
      unitOfMeasure: "",
    },
  });

  useEffect(() => {
    if (metricId) {
      const foundMetric = metricData.find((m) => m.id === metricId);
      if (foundMetric) {
        setMetric(foundMetric);
      }
    }
  }, [metricId]);

  const getFrameworkColor = (framework: string) => {
    if (framework.startsWith("GRI")) return "bg-green-50 text-green-700 border-green-200";
    if (framework.startsWith("ISSB")) return "bg-blue-50 text-blue-700 border-blue-200";
    if (framework.startsWith("GCC")) return "bg-purple-50 text-purple-700 border-purple-200";
    if (framework.startsWith("CSRD")) return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-slate-50 text-slate-700 border-slate-200";
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles(Array.from(e.target.files));
    }
  };

  const onSubmit = async (data: MetricFormData) => {
    try {
      console.log({
        metricId,
        ...data,
        uploadedFiles,
      });
      // Handle form submission logic here
      // await submitMetricUpdate(data);
      addAlert({type:"success", title: "Metric updated successfully!"});

    } catch (error) {
      console.error("Error submitting form:", error);
      addAlert({type:"error", title: "Failed to update metric"});
    }
  };

  const handleCancel = () => {
    // Logic to handle cancellation, e.g., navigate back or reset form
    window.history.back();
  };

  if (!metric) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-muted-foreground">
            {metricId ? "Metric not found" : "No metric ID provided"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="border-2 border-border-main bg-background">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-4 border-border-strong border-b-2">
          <Button variant='outline' size="sm" className="mb-4" onClick={handleCancel }>
            <ArrowLeft className="h-4 w-4 mr-2" />
          </Button>
          <div className="flex-1">
              <CardTitle className="text-2xl font-bold mb-1">{metric.title}</CardTitle>
              <p className="text-sm text-muted-foreground mb-3">Canonical ID: {metric.id}</p>
          </div></div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-background">
            {/* Framework Mappings Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3 p-4 rounded-lg border-border-main border-2">
                <div className="flex items-center gap-2 mb-5">
                  <TbFiles className="text-primary h-5 w-5" />
                  <h3 className="text-primary font-semibold">Framework mappings</h3>
                </div>
                {metric.framework && metric.framework.length > 0 ? (
                  <>
                    {metric.framework.map((fw) => (
                      <div
                        key={fw}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-xs font-semibold px-2 py-1 rounded border ${getFrameworkColor(
                              fw
                            )}`}
                          >
                            {fw.split(" ")[0]}
                          </span>
                          <span className="text-sm font-medium">{fw}</span>
                        </div>
                        <span className="text-sm font-semibold text-slate-600">
                          {Math.floor(Math.random() * 11) + 90}%
                        </span>
                      </div>
                    ))}
                  </>
                ) : (
                  <p className="text-sm text-muted-foreground">No framework mappings</p>
                )}
              </div>

              {/* Governance Section */}
              <div className="space-y-4 p-4 rounded-lg border-border-main border-2">
                <div className="flex items-center gap-2 text-primary font-semibold mb-3">
                  <Users className="h-5 w-5" />
                  <h3>Governance</h3>
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs text-muted-foreground">Owner</Label>
                      <Input
                        placeholder="Assign Owner"
                        {...register("owner")}
                        className="mt-1 text-sm"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Reviewer</Label>
                      <Input
                        placeholder="Assign Reviewer"
                        {...register("reviewer")}
                        className="mt-1 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Due date</Label>
                    <Input
                      type="date"
                      {...register("dueDate")}
                      className="mt-1 text-sm"
                    />
                  </div>
                    <div className="flex justify-between gap-2 mt-1">
                    <Label className="text-xs text-muted-foreground">Materiality</Label>

                      <span className="px-3 py-2 rounded text-xs font-medium capitalize transition-colors bg-yellow-50 text-yellow-500">
                        low
                      </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="metricValue" className="text-sm font-semibold">
                  Metric value
                </Label>
                <Input
                  id="metricValue"
                  type="number"
                  step="any"
                  placeholder="Enter value"
                  {...register("metricValue", {
                    required: "Metric value is required",
                    min: { value: 0, message: "Value must be positive" },
                  })}
                  className="mt-2"
                />
                {errors.metricValue && (
                  <p className="text-xs text-red-500 mt-1">{errors.metricValue.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="unitOfMeasure" className="text-sm font-semibold">
                  Unit of measure
                </Label>
                <Input
                  id="unitOfMeasure"
                  type="text"
                  placeholder={metric.unit}
                  {...register("unitOfMeasure")}
                  className="mt-2"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="reportingPeriod" className="text-sm font-semibold">
                  Reporting period
                </Label>
                <Input
                  id="reportingPeriod"
                  type="text"
                  placeholder="2024"
                  {...register("reportingPeriod", {
                    required: "Reporting period is required",
                  })}
                  className="mt-2"
                />
                {errors.reportingPeriod && (
                  <p className="text-xs text-red-500 mt-1">{errors.reportingPeriod.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="sourceSystem" className="text-sm font-semibold">
                  Source system
                </Label>
                <Input
                  id="sourceSystem"
                  type="text"
                  placeholder="e.g., SAP, Utility API"
                  {...register("sourceSystem")}
                  className="mt-2"
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <Label htmlFor="notes" className="text-sm font-semibold">
                Notes
              </Label>
              <Textarea
                id="notes"
                placeholder="Instructions, assumptions, or calculation context"
                {...register("notes")}
                className="mt-2 min-h-[100px]"
              />
            </div>

            {/* Supporting Documents */}
            <div>
              <Label className="text-sm font-semibold">Supporting documents</Label>
              <div className="mt-2 border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-slate-400 transition-colors">
                <input
                  type="file"
                  id="fileUpload"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label htmlFor="fileUpload" className="cursor-pointer">
                  <Upload className="mx-auto h-10 w-10 text-slate-400 mb-3" />
                  <p className="text-sm font-medium text-slate-700">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Browse files</p>
                </label>
                {uploadedFiles.length > 0 && (
                  <div className="mt-4 text-left">
                    <p className="text-xs font-medium text-slate-600 mb-2">
                      Uploaded files:
                    </p>
                    <ul className="space-y-1">
                      {uploadedFiles.map((file, idx) => (
                        <li key={idx} className="text-xs text-slate-500">
                          {file.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4 gap-4">
              <Button type="submit" size="lg" className="gap-2" disabled={isSubmitting}>
                <CheckCircle className="h-4 w-4" />
                {isSubmitting ? "Updating..." : "Update Metric"}
              </Button>
              <Button variant='outline' type="button" size="lg" className="gap-2" onClick={handleCancel}>
                <XCircle className="h-4 w-4" />
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
