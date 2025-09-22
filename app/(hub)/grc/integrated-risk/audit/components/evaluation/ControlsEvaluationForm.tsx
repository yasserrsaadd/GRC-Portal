"use client";
import { Input } from "@/components/ui/input";
import EvaluationTextArea from "./EvaluationTextArea";
import FormField from "./FormField";
import DatePicker from "./DatePicker";
import FormActions from "./FormActions";
import FileUpload from "./FileUpload";
import SelectField from "./SelectField";

export default function ControlsEvaluationForm() {
  return (
    <div className="max-w-5xl mx-auto p-6 bg-color-page shadow rounded-lg space-y-6">
      <h2 className="text-xl font-semibold text-center text-color-primary">
        Controls Evaluation
      </h2>

      {/* Top Row */}
      <div className="grid grid-cols-5 gap-2">
        <FormField label="Control ID" className="col-span-1 ">
          <Input disabled value="Auto" />
        </FormField>

        <FormField label="Mitigation Strategy" className="col-span-2">
          <Input disabled value="Auto linked to Mitigation Strategies" />
        </FormField>

        <SelectField
        className="col-span-2  w-full"
            label="Implementation Status"
            placeholder="Select status"
            defaultValue="implemented"
            options={[{ value: "implemented", label: "Implemented" },{ value: "pending", label: "Pending" }, { value: "not_implemented", label: "Not Implemented" }]}
            />
      </div>
      {/* Middle Row */}
      <div className="grid grid-cols-2 gap-4">
        <SelectField
            label="Design Effectiveness"
            placeholder="Select effectiveness"
            defaultValue="effective"
            options={[{ value: "effective", label: "Effective" },{ value: "ineffective", label: "Ineffective" }]}
            />
            <SelectField
            label="Operating Effectivenesss"
            placeholder="Select effectiveness"
            defaultValue="effective"
            options={[{ value: "effective", label: "Effective" },{ value: "ineffective", label: "Ineffective" }]}
            />
      </div>

      {/* Evaluation */}
      <EvaluationTextArea />

      {/* Dates & Evaluator */}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Test Date">
          <DatePicker placeholder="Date" />
        </FormField>
        <SelectField
            label="Evaluator"
            placeholder="Select evaluator"
            options={[{ value: "user1", label: "User 1" },{ value: "user2", label: "User 2" }]}
            />

      </div>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Evidence">
          <FileUpload />
        </FormField>

        <FormField label="Next Review Date">
          <DatePicker placeholder="Date" />
        </FormField>
      </div>
      {/* Actions */}
      <FormActions />
    </div>
  );
}
