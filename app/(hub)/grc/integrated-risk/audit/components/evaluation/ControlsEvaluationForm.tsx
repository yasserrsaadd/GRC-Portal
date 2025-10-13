"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { ControlledDate, ControlledFileUpload, ControlledSelect } from "@/hooks/useFormAdapters";
import { type EvaluationFormValues, evaluationSchema } from "@/schemas/audit-system/evaluationSchema";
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

const Authorization = `Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOnsidHlwZSI6IlVzZXIiLCJpZCI6MTcxLCJuYW1lIjoiTW8gU2FsYWgiLCJlbWFpbCI6Im1vLnNhbGFoQGxldmVsdXBlc2cuY28iLCJvcmdhbml6YXRpb24iOnsiaWQiOjEsIm5hbWUiOiJMZXZlbFVwIEVTRyJ9fSwiaWF0IjoxNzU5NTc2NjAwLCJleHAiOjE3NjAxODE0MDB9.ThyOBQIrBUC4SggQ9MKXlJzU2E6kvZ5kED1JtbuG2BTGJP9h7cetHY4EpuZ3cOx2dMmha9cGQPUZrcB2uo-65eY2wHy-xfAaYsXQrcuORT_-EZQ1rd4Sklq5aRLqmuV5OVSNyTT32ggI8rT2GAsgp2E4hlaPtaMK3lDXZ-xYbuOmlu-aUQjU_Vb-T10EzEoRwNFVVtroPWzzVG-OWjdzleO-8j2tbnJu6oJRJ-2P3J3WeY17YONamg1rYSTV55ntGG3Re4dBj5JHyGZwfWXzPOrrUz539foConhcGGdRnkQ7schMIO6qiltqKbac1L5ti801TIUrQ1KZDf_irsPxUA`;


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

export default function ControlsEvaluationForm() {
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

  // ✅ Memoized submit handler
  const onSubmit = useCallback(
    async (data: EvaluationFormValues) => {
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

        const { data: createContr } = await axios.post(
          "https://audit-management-system-staging.azurewebsites.net/evaluations",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data", Authorization },
          }
        );

        console.log("✅ Sent:", createContr);

        reset(defaultEvaluationValues);
        setFormKey((prev) => prev + 1);
      } catch (err) {
        console.error("❌ Error submitting:", err);
      }
    },
    [reset]
  );

  // ✅ Memoized clear handler
  const handleClear = useCallback(() => {
    reset(defaultEvaluationValues);
    setFormKey((prev) => prev + 1);
  }, [reset]);

  // ✅ Fetch strategies with cleanup
  useEffect(() => {
    let isMounted = true;

    async function getStrategies() {
      try {
        const response = await axios.get(
          "https://portals3-staging-dwdwc5d6dnhyhpbb.uksouth-01.azurewebsites.net/mitigation-strategy-types",
          { headers: { Authorization } }
        );

        if (response.status === 200 && isMounted) {
          setStrategies(
            response.data.map((strategy: any) => ({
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

  // ✅ Memoized form sections
  const topRowSection = useMemo(
    () => (
      <div className="grid grid-cols-5 gap-2">
        <FormField label="Control ID" className="col-span-1">
          <Controller
            name="controlId"
            control={control}
            render={({ field }) => <Input {...field} disabled />}
          />
        </FormField>

        <FormField label="Mitigation Strategy" className="col-span-2">
          <Controller
            name="mitigationStrategy"
            control={control}
            render={({ field }) => (
              <ControlledSelect
                label="Mitigation Strategy"
                placeholder="Select strategy"
                field={field}
                value={field.value}
                options={strategies}
                showLabel={false}
              />
            )}
          />
        </FormField>

        <Controller
          name="implementationStatus"
          control={control}
          render={({ field }) => (
            <ControlledSelect
              className="col-span-2"
              label="Implementation Status"
              placeholder="Select status"
              field={field}
              options={IMPLEMENTATION_STATUS_OPTIONS}
            />
          )}
        />
      </div>
    ),
    [control, strategies]
  );

  const middleRowSection = useMemo(
    () => (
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
    ),
    [control]
  );

  const evaluationSection = useMemo(
    () => (
      <FormField label="Evaluation">
        <Controller
          name="evaluation"
          control={control}
          render={({ field }) => <EvaluationTextArea {...field} />}
        />
      </FormField>
    ),
    [control]
  );

  const datesEvaluatorSection = useMemo(
    () => (
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Test Date">
          <Controller
            name="testDate"
            control={control}
            render={({ field }) => <ControlledDate placeholder="Date" field={field} />}
          />
        </FormField>

        <Controller
          name="evaluator"
          control={control}
          render={({ field }) => (
            <ControlledSelect
              label="Evaluator"
              placeholder="Select evaluator"
              field={field}
              options={EVALUATOR_OPTIONS}
            />
          )}
        />
      </div>
    ),
    [control]
  );

  const evidenceReviewSection = useMemo(
    () => (
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Evidence">
          <Controller
            name="evidence"
            control={control}
            render={({ field }) => (
              <ControlledFileUpload placeholder="Upload file" field={field} />
            )}
          />
        </FormField>

        <FormField label="Next Review Date">
          <Controller
            name="nextReviewDate"
            control={control}
            render={({ field }) => <ControlledDate placeholder="Date" field={field} />}
          />
        </FormField>
      </div>
    ),
    [control]
  );

  return (
    <form
      key={formKey}
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto p-6 bg-color-page shadow rounded-lg space-y-6"
    >
      <Heading title="Controls Evaluation" />
      {topRowSection}
      {middleRowSection}
      {evaluationSection}
      {datesEvaluatorSection}
      {evidenceReviewSection}
      <FormActions isSubmitting={isSubmitting} onClear={handleClear} />
    </form>
  );
}