

"use client";
import FileDropzone from "@/components/dragDrop/drag-drop-component";
import GlobalSelect from "@/components/globalSelect/GlobalSelect";
import { Checkbox } from "@/components/ui/checkbox";
import FormField from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAlert } from "@/context/alert-context";
import { ControlledSelect } from "@/hooks/useFormAdapters";
import Requests from "@/lib/api";
import { ControlFrequency, EffectivenessEnum, type EvaluationFormValues, evaluationSchema, IMPLEMENTATION_STATUS_OPTIONS, TestingApproach } from "@/schemas/audit-system/evaluationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import Heading from "../common/Heading";
import FormActions from "./FormActions";
import LinkedRisksComponent from "./linkedRisks";

const testingApproaches = [
  { id: "inquiry", value: TestingApproach.INQUIRY, label: "Inquiry" },
  { id: "observation", value: TestingApproach.OBSERVATION, label: "Observation" },
  { id: "re-performance", value: TestingApproach.RE_PERFORMANCE, label: "Re-performance" },
  { id: "data-analytics", value: TestingApproach.DATA_ANALYTICS, label: "Data Analytics/CAATs" },
  { id: "inspection-docs", value: TestingApproach.INSPECTION, label: "Inspection of Documentation" },
];

const FREQUENCY_OPTIONS = [
  { value: ControlFrequency.DAILY, label: "Daily" },
  { value: ControlFrequency.WEEKLY, label: "Weekly" },
  { value: ControlFrequency.MONTHLY, label: "Monthly" },
  { value: ControlFrequency.QUARTERLY, label: "Quarterly" },
  { value: ControlFrequency.ANNUAL, label: "Annually" },
];

export default function ControlsEvaluationForm() {
  const { addAlert } = useAlert();
  
  const [strategies, setStrategies] = useState<{ value: string; label: string }[]>([]);
  const [usersOptions, setUsersOptions] = useState<{ value: string; label: string }[]>([]);

  const handleControlTypeChange = (type: string, checked: boolean) => {
    const currentTypes = watch("control_types") || [];
    if (checked) {
      setValue("control_types", [...currentTypes, type]);
    } else {
      setValue("control_types", currentTypes.filter((t) => t !== type));
    }
  };

  const handleTestingApproachChange = (approach: TestingApproach, checked: boolean) => {
    const currentApproaches = watch("test_approaches") || [];
    if (checked) {
      setValue("test_approaches", [...currentApproaches, approach]);
    } else {
      setValue("test_approaches", currentApproaches.filter((a) => a !== approach));
    }
  };

  const [formKey, setFormKey] = useState(0);

  const methods = useForm<EvaluationFormValues>({
    resolver: zodResolver(evaluationSchema),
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
        // control_owner: controlOwner,
        // control_operator: controlOperator || controlOwner,
      });

      const formData = new FormData();
      
      // Add arrays as repeated form entries so backend receives arrays (e.g. control_types[])
      // Control Types
      if (data.control_types && data.control_types.length > 0) {
        data.control_types.forEach((ct) => {formData.append("control_types[]", ct)});
      }

      // Test Approaches
      if (data.test_approaches && data.test_approaches.length > 0) {
        data.test_approaches.forEach((ta) => {formData.append("test_approaches[]", ta)});
      }

      // Risk IDs
      if (data.risk_ids && data.risk_ids.length > 0) {
        data.risk_ids.forEach((rid) => {formData.append("risk_ids[]", rid)});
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
      formData.append("control_owner", data.controlOwner);
      if (data.controlOperator) {
        formData.append("control_operator", data.controlOperator);
      } else {
        formData.append("control_operator", data.controlOwner);
      }
      
      // Add files if any
      if (data.evidences && data.evidences.length > 0) {
        data.evidences.forEach((file, index) => {
          formData.append(`evidences[${index}]`, file);
        });
      }

      const res = await Requests.Audit.createEvaluation(formData);
      console.log("✅ Response from createEvaluation:", res);

      if (res != null) {
        addAlert?.({
          type: "success",
          title: "Submitted",
          description: "Evaluation successfully submitted.",
        });
        
        // Reset form
        reset();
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
    // setControlOwner("user1");
    // setControlOperator("");
    setFormKey((prev) => prev + 1);
  };

  useEffect(() => {
    let isMounted = true;

    async function getStrategies() {
      try {
        const response = await Requests.S3.getMitigationStrategyTypes();

        if (isMounted) {
          setStrategies(
            response.map((strategy: {_id: string; name: string}) => ({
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
  useEffect(() => {
    let isMounted = true;
  
    async function getUsers() {
      try {
        const response = await Requests.Audit.getUsers() as { id: string; name: string }[];
        console.log("✅ Fetched users:", response);
        if (isMounted) {
          setUsersOptions(
            response.map((user) => ({
              value: user.id,
              label: user.name,
            }))
          );
        }
      } catch (error) {
        if (isMounted) {
          console.error("❌ Error fetching users:", error);
        }
      }
    }
  
    getUsers();
  
    return () => {
      isMounted = false;
    };
  }, []);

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
        <FormField label="Control ID">
            <Input placeholder="Auto" value="auto" disabled />
        </FormField>

        <FormField label="Mitigation Strateg" error={errors.mitigation_strategy_id?.message}>
          <Controller
            name="mitigation_strategy_id"
            control={control}
            render={({ field }) => (
                <GlobalSelect
                  placeholder="Select strategy"
                  items={strategies.map(opt => ({ itemName: opt.label, value: opt.value }))}
                  value={field.value}
                  onChange={field.onChange}
                />
            )}
          />
        </FormField>

        <FormField label="Implementation Status" error={errors.implementaion_status?.message}>
          <Controller
            name="implementaion_status"
            control={control}
            render={({ field }) => (
                <ControlledSelect
                  label=""
                  placeholder="Select status"
                  field={field}
                  options={Object.values(IMPLEMENTATION_STATUS_OPTIONS).map(value => ({ value, label: value }))}
                />
            )}
          />
        </FormField>

        <FormField label="">
          <Label className="block text-sm font-medium mb-1" htmlFor="control-owner">
            Control Owner
          </Label>
          <Controller
            name="controlOwner"
            control={control}
            render={({ field }) => (
            <ControlledSelect
              label=""
              field={field}
              placeholder="Select control owner"
              options={usersOptions.map(opt => ({ label: opt.label, value: opt.value }))}
            />)}
          />
        </FormField>

        <FormField label="">
          <Label className="block text-sm font-medium mb-1" htmlFor="control-operator">
            Control Operator <span className="text-xs text-muted-foreground">(if different)</span>
          </Label>
          <Controller
            name="controlOperator"
            control={control}
            render={({ field }) => (
            <ControlledSelect
              label=""
              field={field}
              placeholder="Same as owner"
              options={usersOptions.map(opt => ({ label: opt.label, value: opt.value }))}
            />)}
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
            {testingApproaches.map((opt) => (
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
      <FormField label="Evaluation Details" error={errors.evaluation?.message}>
        <Controller
          name="evaluation"
          control={control}
          render={({ field }) => (
              <Textarea
                {...field}
                placeholder="Enter detailed evaluation findings, testing results, and observations..."
                rows={4}
                className="w-full"
              />
          )}
        />
      </FormField>

      {/* Test Date & Evaluator - 2 Column Grid */}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Test Date" error={errors.test_at?.message}>
          <Controller
            name="test_at"
            control={control}
            render={({ field }) => (
                <Input
                  {...field}
                  type="date"
                  id="testDate"
                  className="w-full"
                />
            )}
          />
        </FormField>

        <FormField label="" classNames={{label:"hidden"}}>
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

      <FormActions isSubmitting={isSubmitting} onClear={handleClear} />
    </form></FormProvider>
  );
}