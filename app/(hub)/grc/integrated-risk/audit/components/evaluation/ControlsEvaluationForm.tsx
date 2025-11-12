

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
import { Controller, FormProvider, useForm } from "react-hook-form";


import Heading from "../common/Heading";
import FormActions from "./FormActions";
import FormField from "./FormField";
import LinkedRisksComponent from "./linkedRisks";

enum IMPLEMENTATION_STATUS_OPTIONS {
  Implemented = "Implemented",
  Pending = "Pending",
  NotImplemented = "Not Implemented",
}

enum EffectivenessEnum {
  Effective = "Effective",
  Ineffective = "Ineffective",
}

const EVALUATOR_OPTIONS = [
  { value: "user1", label: "User 1" },
  { value: "user2", label: "User 2" },
];

const FREQUENCY_OPTIONS = [
  { value: "Daily", label: "Daily" },
  { value: "Weekly", label: "Weekly" },
  { value: "Monthly", label: "Monthly" },
  { value: "Quarterly", label: "Quarterly" },
  { value: "Annually", label: "Annually" },
  { value: "Ad Hoc", label: "Ad Hoc" },
];

const USERS_OPTIONS = [
  { value: "user1", label: "Jane Doe, Compliance Manager" },
  { value: "user2", label: "John Smith, Risk Officer" },
  { value: "user3", label: "Sarah Johnson, Internal Auditor" },
  { value: "user4", label: "Michael Brown, Operations Manager" },
  { value: "user5", label: "Emily Davis, IT Security Lead" },
];

export default function ControlsEvaluationForm() {
  const { addAlert } = useAlert();

  const [controlOwner, setControlOwner] = useState<string>("user1");
  const [controlOperator, setControlOperator] = useState<string>("");

  const handleControlTypeChange = (type: string, checked: boolean) => {
    const currentTypes = watch("control_types") || [];
    if (checked) {
      setValue("control_types", [...currentTypes, type]);
    } else {
      setValue("control_types", currentTypes.filter((t) => t !== type));
    }
  };

  const handleTestingApproachChange = (approach: string, checked: boolean) => {
    const currentApproaches = watch("test_approaches") || [];
    if (checked) {
      setValue("test_approaches", [...currentApproaches, approach]);
    } else {
      setValue("test_approaches", currentApproaches.filter((a) => a !== approach));
    }
  };

  const [strategies, setStrategies] = useState<{ value: string; label: string }[]>([]);
  const [formKey, setFormKey] = useState(0);

  const methods = useForm<EvaluationFormValues>({
    resolver: zodResolver(evaluationSchema),
    defaultValues: {
      control_types: [],
      control_objectives: "",
      control_frequency: "",
      test_approaches: [],
      test_at: "",
      implementaion_status: undefined,
      design_effectiveness: undefined,
      operating_effectiveness: undefined,
      evaluation: "",
      evidences: [],
      mitigation_strategy_id: "",
      risk_ids: [],
      evaluator: undefined,
    },
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting, errors },
    reset,
    setValue,
    watch,
  } = methods;

  const onSubmit = async (data: EvaluationFormValues) => {
    try {
      console.log("📤 Submitting evaluation data:", {
        ...data,
        control_owner: controlOwner,
        control_operator: controlOperator || controlOwner,
      });

      const formData = new FormData();
      
      // Add arrays as repeated form entries so backend receives arrays (e.g. control_types[])
      // Control Types
      if (data.control_types && data.control_types.length > 0) {
        data.control_types.forEach((ct) => formData.append("control_types[]", ct));
      }

      // Test Approaches
      if (data.test_approaches && data.test_approaches.length > 0) {
        data.test_approaches.forEach((ta) => formData.append("test_approaches[]", ta));
      }

      // Risk IDs
      if (data.risk_ids && data.risk_ids.length > 0) {
        data.risk_ids.forEach((rid) => formData.append("risk_ids[]", rid));
      }    
      // Add simple fields
      formData.append("control_objectives", data.control_objectives);
      formData.append("control_frequency", data.control_frequency);
      formData.append("test_at", data.test_at);
      formData.append("implementaion_status", data.implementaion_status);
      formData.append("design_effectiveness", data.design_effectiveness);
      formData.append("operating_effectiveness", data.operating_effectiveness);
      formData.append("evaluation", data.evaluation);
      formData.append("mitigation_strategy_id", data.mitigation_strategy_id);
      
      // Add control owner and operator
      formData.append("control_owner", controlOwner);
      if (controlOperator) {
        formData.append("control_operator", controlOperator);
      }
      
      // Add files if any
      if (data.evidences && data.evidences.length > 0) {
        data.evidences.forEach((file, index) => {
          formData.append(`evidences[${index}]`, file);
        });
      }

      const res = await Requests.Audit.createEvaluation(formData);

      if (res != null) {
        addAlert?.({
          type: "success",
          title: "Submitted",
          description: "Evaluation successfully submitted.",
        });
        
        // Reset form
        reset();
        setControlOwner("user1");
        setControlOperator("");
        setFormKey((prev) => prev + 1);
      } else {
        addAlert?.({
          type: "error",
          title: "Error",
          description: "There was an error submitting the evaluation.",
        });
      }
      
      console.log("✅ Sent:", res);
    } catch (err) {
      console.error("❌ Error submitting:", err);
      addAlert?.({
        type: "error",
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to submit evaluation.",
      });
    }
  };

  const handleClear = () => {
    reset();
    setControlOwner("user1");
    setControlOperator("");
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

  // لما تيجي الـ API بتاعة الـ Users، استخدم ده:
  // useEffect(() => {
  //   let isMounted = true;
  //
  //   async function getUsers() {
  //     try {
  //       const response = await Requests.Users.getAll();
  //
  //       if (isMounted) {
  //         setUsersOptions(
  //           response.map((user: any) => ({
  //             value: user._id,
  //             label: `${user.name}, ${user.role}`,
  //           }))
  //         );
  //       }
  //     } catch (error) {
  //       if (isMounted) {
  //         console.error("❌ Error fetching users:", error);
  //       }
  //     }
  //   }
  //
  //   getUsers();
  //
  //   return () => {
  //     isMounted = false;
  //   };
  // }, []);

  return (
    <FormProvider {...methods}>
    <form
      key={formKey}
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto p-6 bg-color-page shadow rounded-lg space-y-6"
    >
      <Heading className="text-[#359A9B] text-2xl " title="Controls Evaluation" />

      {/* Top Section - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="">
            <Label className="block text-sm font-medium " htmlFor="control-id">
              Control ID
            </Label>
            <Input placeholder="Auto" value="auto" disabled />
        </FormField>

        <FormField label="">
          <Controller
            name="mitigation_strategy_id"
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
                {errors.mitigation_strategy_id && (
                  <p className="text-xs text-red-500 mt-1">{errors.mitigation_strategy_id.message}</p>
                )}
              </>
            )}
          />
        </FormField>

        <FormField label="">
          <Controller
            name="implementaion_status"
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
                  options={Object.values(IMPLEMENTATION_STATUS_OPTIONS).map(value => ({ value, label: value }))}
                />
                {errors.implementaion_status && (
                  <p className="text-xs text-red-500 mt-1">{errors.implementaion_status.message}</p>
                )}
              </>
            )}
          />
        </FormField>

        <FormField label="">
          <Label className="block text-sm font-medium mb-1" htmlFor="control-owner">
            Control Owner
          </Label>
          <GlobalSelect
            label=""
            placeholder="Select control owner"
            items={USERS_OPTIONS.map(opt => ({ itemName: opt.label, value: opt.value }))}
            value={controlOwner}
            onChange={setControlOwner}
          />
        </FormField>

        <FormField label="">
          <Label className="block text-sm font-medium mb-1" htmlFor="control-operator">
            Control Operator <span className="text-xs text-muted-foreground">(if different)</span>
          </Label>
          <GlobalSelect
            label=""
            placeholder="Same as owner"
            items={USERS_OPTIONS.map(opt => ({ itemName: opt.label, value: opt.value }))}
            value={controlOperator}
            onChange={setControlOperator}
          />
        </FormField>
      </div>


     {/* linked risks */}
        <LinkedRisksComponent/>


      {/* Control Objective - Full Width */}
      <FormField label="">
        <Controller
          name="control_objectives"
          control={control}
          render={({ field }) => (
            <>
              <Label className="block text-sm font-medium mb-1" htmlFor="control-objective">
                Control Objective
              </Label>
              <Textarea
                {...field}
                id="control-objective"
                className="block w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                placeholder="What risk is being mitigated? What should this control achieve?"
                rows={2}
              />
              {errors.control_objectives && (
                <p className="text-xs text-red-500 mt-1">{errors.control_objectives.message}</p>
              )}
            </>
          )}
        />
      </FormField>

      {/* Control Frequency - Full Width */}
      <FormField label="">
        <Controller
          name="control_frequency"
          control={control}
          render={({ field }) => (
            <>
              <GlobalSelect
                label="Control Frequency"
                placeholder="Select frequency"
                items={FREQUENCY_OPTIONS.map(opt => ({ itemName: opt.label, value: opt.value }))}
                value={field.value}
                onChange={field.onChange}
              />
              {errors.control_frequency && (
                <p className="text-xs text-red-500 mt-1">{errors.control_frequency.message}</p>
              )}
            </>
          )}
        />
      </FormField>

      {/* Control Type & Testing Approach - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-8">
        {/* Control Type Column */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Control Type</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "preventive", value: "Preventive", label: "Preventive" },
              { id: "detective", value: "Detective", label: "Detective" },
              { id: "corrective", value: "Corrective", label: "Corrective" },
              { id: "manual", value: "Manual", label: "Manual" },
              { id: "automated", value: "Automated", label: "Automated" },
              { id: "itDependent", value: "IT-Dependent", label: "IT-Dependent" },
            ].map((opt) => (
              <div key={opt.value} className="flex items-center space-x-3">
                <Checkbox
                  id={opt.id}
                  checked={(watch("control_types") || []).includes(opt.value)}
                  onCheckedChange={(checked) => handleControlTypeChange(opt.value, checked as boolean)}
                />
                <Label htmlFor={opt.id} className="text-sm cursor-pointer">
                  {opt.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Testing Approach Column */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Testing Approach</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "inquiry", value: "Inquiry", label: "Inquiry" },
              { id: "observation", value: "Observation", label: "Observation" },
              { id: "re-performance", value: "Re-performance", label: "Re-performance" },
              { id: "data-analytics", value: "Data Analytics/CAATs", label: "Data Analytics/CAATs" },
              { id: "inspection-docs", value: "Inspection of Documentation", label: "Inspection of Documentation" },
            ].map((opt) => (
              <div key={opt.value} className="flex items-center space-x-3">
                <Checkbox
                  id={opt.id}
                  checked={(watch("test_approaches") || []).includes(opt.value)}
                  onCheckedChange={(checked) => handleTestingApproachChange(opt.value, checked as boolean)}
                />
                <Label htmlFor={opt.id} className="text-sm cursor-pointer">
                  {opt.label}
                </Label>
              </div>
            ))}
          </div>
        </div>    
        </div>




      {/* Design & Operating Effectiveness - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Controller
          name="design_effectiveness"
          control={control}
          render={({ field }) => (
            <>
              <ControlledSelect
                label="Design Effectiveness"
                placeholder="Select effectiveness"
                field={field}
                options={Object.values(EffectivenessEnum).map(value => ({ value, label: value }))}
              />
              {errors.design_effectiveness && (
                <p className="text-xs text-red-500 mt-1">{errors.design_effectiveness.message}</p>
              )}
            </>
          )}
        />

        <Controller
          name="operating_effectiveness"
          control={control}
          render={({ field }) => (
            <>
              <ControlledSelect
                label="Operating Effectiveness"
                placeholder="Select effectiveness"
                field={field}
                options={Object.values(EffectivenessEnum).map(value => ({ value, label: value }))}
              />
              {errors.operating_effectiveness && (
                <p className="text-xs text-red-500 mt-1">{errors.operating_effectiveness.message}</p>
              )}
            </>
          )}
        />
      </div>
      {/* Evaluation - Full Width */}
      <FormField label="Evaluation Details">
        <Controller
          name="evaluation"
          control={control}
          render={({ field }) => (
            <>
              <Textarea
                {...field}
                placeholder="Enter detailed evaluation findings, testing results, and observations..."
                rows={4}
                className="w-full"
              />
              {errors.evaluation && (
                <p className="text-xs text-red-500 mt-1">{errors.evaluation.message}</p>
              )}
            </>
          )}
        />
      </FormField>

      {/* Test Date & Evaluator - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="" className="w-full">
          <Controller
            name="test_at"
            control={control}
            render={({ field }) => (
              <>
                <Label className="block text-sm font-medium mb-2" htmlFor="testDate">Test Date</Label>
                <Input
                  {...field}
                  type="date"
                  id="testDate"
                  className="w-full"
                />
                {errors.test_at && (
                  <p className="text-xs text-red-500 mt-1">{errors.test_at.message}</p>
                )}
              </>
            )}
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
        onFilesSelected={(files) => { setValue("evidences", files); }}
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
    </form></FormProvider>
  );
}