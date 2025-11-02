"use client";
import FileDropzone from "@/components/dragDrop/drag-drop-component";
import GlobalSelect from "@/components/globalSelect/GlobalSelect";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAlert } from "@/context/alert-context";
import { ControlledSelect } from "@/hooks/useFormAdapters";
import Requests from "@/lib/api";
import { type EvaluationFormValues, evaluationSchema } from "@/schemas/audit-system/evaluationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Heading from "../common/Heading";
import { EvaluationTextArea } from "./EvaluationTextArea";
import FormActions from "./FormActions";
import FormField from "./FormField";

export interface EvaluationData {
  _id: string;
  category: string;
  comment: string;
  controlDesign: string;
  controlOperatingEffectiveness: number;
  createdAt: string;
  updatedAt: string;
  file?: string;
  mitigationStrategyId: string;
  name: string;
  objectives: string;
  owner: string;
  progress: number;
  relatedRisks: string[];
  tagColleagues: string[];
  targetImplementationDate: string;
  userId: string;
  controlOwner: string;
  controlOperator: string;
  controlFrequency: string;
}

interface ControlTypes {
  preventive: boolean;
  detective: boolean;
  corrective: boolean;
  manual: boolean;
  automated: boolean;
  itDependent: boolean;
}

interface TestingApproaches {
  inquiry: boolean;
  observation: boolean;
  rePerformance: boolean;
  dataAnalytics: boolean;
  inspectionDocs: boolean;
}

const defaultEvaluationValues: EvaluationFormValues = {
  controlId: "Auto",
  mitigationStrategy: "Auto linked to Mitigation Strategies",
  implementationStatus: "implemented",
  designEffectiveness: "effective",
  operatingEffectiveness: "effective",
  evaluation: "",
  evidence: undefined,
  testDate: undefined,
  evaluator: undefined,
  nextReviewDate: undefined,
};

const IMPLEMENTATION_STATUS_OPTIONS = [
  { value: "implemented", label: "Implemented" },
  { value: "pending", label: "Pending" },
  { value: "not_implemented", label: "Not Implemented" },
];

const EFFECTIVENESS_OPTIONS = [
  { value: "effective", label: "Effective" },
  { value: "ineffective", label: "Ineffective" },
];

const EVALUATOR_OPTIONS = [
  { value: "user1", label: "User 1" },
  { value: "user2", label: "User 2" },
];

const FREQUENCY_OPTIONS = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "annually", label: "Annually" },
  { value: "ad_hoc", label: "Ad Hoc" },
];

export default function ControlsEvaluationForm() {
  const { addAlert } = useAlert();

  const [controlTypes, setControlTypes] = useState<ControlTypes>({
    preventive: false,
    detective: true,
    corrective: false,
    manual: true,
    automated: true,
    itDependent: true,
  });

  const [testingApproaches, setTestingApproaches] = useState<TestingApproaches>({
    inquiry: false,
    observation: true,
    rePerformance: false,
    dataAnalytics: true,
    inspectionDocs: true,
  });

  const handleControlChange = (key: keyof ControlTypes): void => {
    setControlTypes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleTestingChange = (key: keyof TestingApproaches): void => {
    setTestingApproaches((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const [strategies, setStrategies] = useState<{ value: string; label: string }[]>([]);
  const [formKey, setFormKey] = useState(0);

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
    reset,
  } = useForm<EvaluationFormValues>({
    resolver: zodResolver(evaluationSchema),
    defaultValues: defaultEvaluationValues,
  });

  const onSubmit = async (data: EvaluationFormValues) => {
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key === "mitigationStrategy") {
          formData.append("strategy_id", String(value));
        } else if (value instanceof File) {
          formData.append(key, value);
        } else if (value !== undefined && value !== null) {
          formData.append(key, String(value));
        }
      });

      const res = await Requests.Audit.createEvaluation(formData);

      if (res != null) {
        addAlert?.({
          type: "success",
          title: "Submitted",
          description: "Evaluation successfully submitted.",
        });
      } else {
        addAlert?.({
          type: "error",
          title: "Error",
          description: "There was an error submitting the evaluation.",
        });
      }

      console.log("✅ Sent:", res);

      reset(defaultEvaluationValues);
      setFormKey((prev) => prev + 1);
    } catch (err) {
      console.error("❌ Error submitting:", err);
    }
  };

  const handleClear = () => {
    reset(defaultEvaluationValues);
    setFormKey((prev) => prev + 1);
  };

  useEffect(() => {
    let isMounted = true;

    async function getStrategies() {
      try {
        const response = await Requests.S3.getMitigationStrategyTypes();

        if (isMounted) {
          setStrategies(
            response.map((strategy: any) => ({
              value: strategy._id,
              label: strategy.name,
            }))
          );
        }
      } catch (error) {
        if (isMounted) {
          console.error("❌ Error fetching strategies:", error);
        }
      }
    }

    getStrategies();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <form
      key={formKey}
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto p-6 bg-color-page shadow rounded-lg space-y-6"
    >
      <Heading title="Controls Evaluation" />

      {/* Top Section - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="">
          <Controller
            name="controlId"
            control={control}
            render={({ field }) => (
              <>
                <Label className="block text-sm font-medium " htmlFor="control-id">
                  Control ID
                </Label>
                <Input placeholder="Auto" value={field.value} disabled />
              </>
            )}
          />
        </FormField>

        <FormField label="">
          <Controller
            name="mitigationStrategy"
            control={control}
            render={({ field }) => (
              <>
                <Label className="block text-sm font-medium" htmlFor="mitigation-strategy">
                  Mitigation Strategy
                </Label>
                <GlobalSelect
                  label=""
                  placeholder="Select strategy"
                  items={strategies.map(opt => ({ itemName: opt.label, value: opt.value }))}
                  value={field.value}
                  onChange={field.onChange}
                />
              </>
            )}
          />
        </FormField>

        <FormField label="">
          <Controller
            name="implementationStatus"
            control={control}
            render={({ field }) => (
              <>
                <Label className="block text-sm font-medium mb-1" htmlFor="implementation-status">
                  Implementation Status
                </Label>
                <ControlledSelect
                  label=""
                  placeholder="Select status"
                  field={field}
                  options={IMPLEMENTATION_STATUS_OPTIONS}
                />
              </>
            )}
          />
        </FormField>

        <FormField label="">
          <Label className="block text-sm font-medium mb-1" htmlFor="control-owner">
            Control Owner
          </Label>
          <Input
            id="control-owner"
            placeholder="Jane Doe, Compliance Manager (from Mitigation Strategy)"
            value="Jane Doe, Compliance Manager (from Mitigation Strategy)"
            disabled
          />
        </FormField>

        <FormField label="">
          <Label className="block text-sm font-medium mb-1" htmlFor="control-operator">
            Control Operator <span className="text-xs text-muted-foreground">(if different)</span>
          </Label>
          <Input id="control-operator" placeholder="Enter operator name" />
        </FormField>

        <FormField label="">
          <Label className="block text-sm font-medium mb-1" htmlFor="linked-risks">
            Linked Risks
          </Label>
          <Input id="linked-risks" placeholder="Enter linked risks" />
        </FormField>
      </div>

      {/* Control Objective - Full Width */}
      <FormField label="">
        <Label className="block text-sm font-medium mb-1" htmlFor="control-objective">
          Control Objective
        </Label>
        <Textarea
          id="control-objective"
          className="block w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          placeholder="What risk is being mitigated? What should this control achieve?"
          rows={2}
        // No Controller: must handle value and onChange manually or via form state/init values
        />
      </FormField>

      {/* Control Frequency - Full Width */}
      <FormField label="">
        <GlobalSelect
          label="Control Frequency"
          placeholder="Select frequency"
          items={FREQUENCY_OPTIONS.map(opt => ({ itemName: opt.label, value: opt.value }))}
          value={""}
          onChange={() => { }}
        />
      </FormField>

      {/* Control Type & Testing Approach - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-8">
        {/* Control Type Column */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Control Type</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Checkbox
                id="preventive"
                checked={controlTypes.preventive}
                onCheckedChange={() => handleControlChange("preventive")}
              />
              <Label htmlFor="preventive" className="text-sm cursor-pointer">
                Preventive
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="detective"
                checked={controlTypes.detective}
                onCheckedChange={() => handleControlChange("detective")}
              />
              <Label htmlFor="detective" className="text-sm cursor-pointer">
                Detective
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="corrective"
                checked={controlTypes.corrective}
                onCheckedChange={() => handleControlChange("corrective")}
              />
              <Label htmlFor="corrective" className="text-sm cursor-pointer">
                Corrective
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="manual"
                checked={controlTypes.manual}
                onCheckedChange={() => handleControlChange("manual")}
              />
              <Label htmlFor="manual" className="text-sm cursor-pointer">
                Manual
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="automated"
                checked={controlTypes.automated}
                onCheckedChange={() => handleControlChange("automated")}
              />
              <Label htmlFor="automated" className="text-sm cursor-pointer">
                Automated
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="itDependent"
                checked={controlTypes.itDependent}
                onCheckedChange={() => handleControlChange("itDependent")}
              />
              <Label htmlFor="itDependent" className="text-sm cursor-pointer">
                IT-Dependent
              </Label>
            </div>
          </div>
        </div>

        {/* Testing Approach Column */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Testing Approach</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <Checkbox
                id="inquiry"
                checked={testingApproaches.inquiry}
                onCheckedChange={() => handleTestingChange("inquiry")}
              />
              <Label htmlFor="inquiry" className="text-sm cursor-pointer">
                Inquiry
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="observation"
                checked={testingApproaches.observation}
                onCheckedChange={() => handleTestingChange("observation")}
              />
              <Label htmlFor="observation" className="text-sm cursor-pointer">
                Observation
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="rePerformance"
                checked={testingApproaches.rePerformance}
                onCheckedChange={() => handleTestingChange("rePerformance")}
              />
              <Label htmlFor="rePerformance" className="text-sm cursor-pointer">
                Re-performance
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="dataAnalytics"
                checked={testingApproaches.dataAnalytics}
                onCheckedChange={() => handleTestingChange("dataAnalytics")}
              />
              <Label htmlFor="dataAnalytics" className="text-sm cursor-pointer">
                Data Analytics/CAATs
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox
                id="inspectionDocs"
                checked={testingApproaches.inspectionDocs}
                onCheckedChange={() => handleTestingChange("inspectionDocs")}
              />
              <Label htmlFor="inspectionDocs" className="text-sm cursor-pointer">
                Inspection of Documentation
              </Label>
            </div>
          </div>
        </div>
      </div>

      {/* Design & Operating Effectiveness - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Controller
          name="designEffectiveness"
          control={control}
          render={({ field }) => (
            <ControlledSelect
              label="Design Effectiveness"
              placeholder="Select effectiveness"
              field={field}
              options={EFFECTIVENESS_OPTIONS}
            />
          )}
        />

        <Controller
          name="operatingEffectiveness"
          control={control}
          render={({ field }) => (
            <ControlledSelect
              label="Operating Effectiveness"
              placeholder="Select effectiveness"
              field={field}
              options={EFFECTIVENESS_OPTIONS}
            />
          )}
        />
      </div>

      {/* Evaluation - Full Width */}
      <FormField label="Evaluation">
        <Controller
          name="evaluation"
          control={control}
          render={({ field }) => <EvaluationTextArea {...field} />}
        />
      </FormField>

      {/* Test Date & Evaluator - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="" className="w-full">
          <Label className="block text-sm font-medium mb-2" htmlFor="testDate">Test Date</Label>
          <Input
            type="date"
            id="testDate"
            className="w-full"

          />

        </FormField>

        <FormField label="">
          <Label className="block text-sm font-medium" htmlFor="evaluator">
            Evaluator (Auditor)
          </Label>
          <Input
            id="evaluator"
            placeholder="Current User (Auto-populated)"
            value="Current User (Auto-populated)"
            disabled
            className="bg-bg-5"
          />
        </FormField>
      </div>


      <FileDropzone
        onFilesSelected={() => { }}
        accept=".pdf,.docx,.txt"
        multiple={false}
        disabled={false}
        className="w-full"
      />

      <div className="border border-primary/10 bg-info/20 rounded p-2 flex items-start mb-4">
        <input
          type="checkbox"
          id="independence-confirm"
          className="mt-1 mr-2"
        />
        <div className="flex-1">
          <label htmlFor="independence-confirm" className="text-xs">
            I confirm independence from control owner and no conflicts of interest
          </label>
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>
              Auditor: John Smith (auto-populated)
            </span>
            <span>
              Date: 2023-12-21 (auto-insertion)
            </span>
          </div>
        </div>
      </div>

      <FormActions isSubmitting={isSubmitting} onClear={handleClear} />
    </form>
  );
}