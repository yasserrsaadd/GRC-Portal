"use client";
import { useState, useCallback, useMemo, memo, useEffect } from "react";
import { Input } from "@/components/ui/input";
import FormField from "../evaluation/FormField";
import SelectField from "../evaluation/SelectField";
import EvaluationTextArea from "../evaluation/EvaluationTextArea";
import FormActions from "../evaluation/FormActions";
import { Button } from "@/components/ui/button";
import ReusableDialog from "../common/ReusableDialog";
import RcaForm from "./RcaForm";
import WPForm from "./WPForm";
import Requests from "@/lib/api";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";


 function FindingsForm() {
  const [form, setForm] = useState({
    findingId: "Auto",
    relatedMitigation: "",
    description: "",
    gap: "",
    priority: "High",
    status: "Open",
    owner: "",
    targetDate: "",
    recommendations: "",
    response: "",
  });

  const handleChange = useCallback((field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const [relatedStrategies, setRelatedStrategies] = useState([]);
  const [loading, setLoading] = useState(false);

  // evaluations

  const handleClear = useCallback(() => {
    setForm({
      findingId: "Auto",
      relatedMitigation: "",
      description: "",
      gap: "",
      priority: "High",
      status: "Open",
      owner: "",
      targetDate: "",
      recommendations: "",
      response: "",
    });
  }, []);

  const handleSave = useCallback(() => {
    console.log("Form Submitted:", form);
  }, [form]);

  const priorityOptions = useMemo(
    () => [
      { value: "High", label: "High" },
      { value: "Medium", label: "Medium" },
      { value: "Low", label: "Low" },
    ],
    []
  );

  const statusOptions = useMemo(
    () => [
      { value: "Open", label: "Open" },
      { value: "InProgress", label: "In Progress" },
      { value: "Closed", label: "Closed" },
    ],
    []
  );

  // Async function to get related strategies
  const getRelatedStrategies = async () => {
    setLoading(true);
    try {
      const res = await Requests.Audit.getRemediation('');
      
      setRelatedStrategies(res.remediations);
    } catch (error) {
      console.error("Failed to fetch related strategies:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch related strategies when component mounts
  useEffect(() => {
    getRelatedStrategies();
  }, []);

  return (
    <div className="p-4 border rounded-md shadow-sm flex flex-col gap-y-4">
      <h2 className="text-lg font-semibold mb-4">Findings</h2>
{
  JSON.stringify(form)
}
      {/* Row 1: Finding ID + Related Mitigation */}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Finding ID">
          <Input value={form.findingId} disabled />
        </FormField>

        <div>
          <label className="text-sm font-medium">Related Mitigation Strategy/Control</label>
          <Select onValueChange={(val) => handleChange("relatedMitigation", val)}>
            <SelectTrigger className="bg-section border-strong w-full">
              <SelectValue placeholder="Choose strategy" />
            </SelectTrigger>
            <SelectContent className="bg-page border-strong">
              {relatedStrategies && relatedStrategies?.map((strategy: any) => (
                <SelectItem className="bg-page" key={strategy.id} value={strategy.id}>
                  {strategy.code}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Row 2: Finding Description */}
      {/* <EvaluationTextArea /> */}
      <FormField label="Evaluation">
        <Textarea
          placeholder="Enter Text"
          className="resize-none"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
      </FormField>
      {/* Row 3: Gap Identified + Priority */}
      <div className="grid grid-cols-2 gap-4">
        {/* Gap Identified */}
        <FormField label="Gap Identified">
          <textarea
            value={form.gap}
            onChange={(e) => handleChange("gap", e.target.value)}
            placeholder="Summarise the control deficiency..."
            className="border rounded-md p-2 text-sm resize-none h-24"
          />
        </FormField>

        {/* Priority + Buttons */}
        <div className="flex flex-col gap-2">
          <SelectField
            label="Priority"
            placeholder="Select Priority"
            defaultValue={form.priority}
            onChange={(val) => handleChange("priority", val)}
            options={priorityOptions}
          />

          {/* Buttons under Priority */}
          <div className="flex gap-2">
            <ReusableDialog
              title="RCA - FIND-2025-001"
              trigger={
                <Button
                  variant="default"
                  className="px-3 py-1 rounded-md transition"
                >
                  RCA
                </Button>
              }
            >
              <RcaForm />
            </ReusableDialog>

            <ReusableDialog
              title="Working Paper"
              trigger={
                <Button
                  variant="default"
                  className="px-3 py-1 rounded-md transition"
                >
                  +WP
                </Button>
              }
            >
              <WPForm />
            </ReusableDialog>
          </div>
        </div>
      </div>

      {/* Row 4: Status + Owner + Target Completion Date */}
      <div className="grid grid-cols-3 gap-4">
        <SelectField
          label="Status"
          placeholder="Select Status"
          defaultValue={form.status}
          onChange={(val) => handleChange("status", val)}
          options={statusOptions}
        />

        <FormField label="Owner">
          <Input
            value={form.owner}
            onChange={(e) => handleChange("owner", e.target.value)}
            placeholder="Owner Name"
          />
        </FormField>

        <FormField label="Target Completion Date">
          <Input
            type="date"
            value={form.targetDate}
            onChange={(e) => handleChange("targetDate", e.target.value)}
          />
        </FormField>
      </div>

      {/* Row 5: Internal Audit Recommendations */}
      <FormField label="Internal Audit Recommendations">
        <textarea
          value={form.recommendations}
          onChange={(e) => handleChange("recommendations", e.target.value)}
          placeholder={`1. WHAT: ...`}
          className="border rounded-md p-2 text-sm resize-none h-24"
        />
      </FormField>

      {/* Row 6: Management Action Plan & Response */}
      <FormField label="Management Action Plan & Response">
        <textarea
          value={form.response}
          onChange={(e) => handleChange("response", e.target.value)}
          placeholder={`For each recommendation provide: ...`}
          className="border rounded-md p-2 text-sm resize-none h-24"
        />
      </FormField>

      {/* Row 8: Actions */}
      <FormActions />
    </div>
  );
}


export default memo(FindingsForm);