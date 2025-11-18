// components/AuditPlanForm.tsx
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { AiOutlineSave } from "react-icons/ai";
import { BiFile } from "react-icons/bi";
import * as z from "zod";

import GlobalSelect from "@/components/globalSelect/GlobalSelect";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import usePlanningStore from "@/store/audit/planningStore";
import useToggleStore from "@/store/sharedStore";
import { useCallback, useEffect, useState } from "react";

type Owner = {
  id: string;
  name: string;
};

// Zod validation schema
const auditPlanSchema = z.object({
  name: z.string().min(1, "Plan name is required"),
  owner_id: z.string().min(1, "Plan owner is required"),
  period: z
    .string()
    .min(1, "Period is required")
    .regex(
      /^\d{4}(\s-\s\d{4})?$/,
      'Period must be in format "YYYY" or "YYYY - YYYY" (e.g., "2024" or "2024 - 2025")'
    ),
  objectives: z.string().optional(),
  summary: z.string().optional(),
});

type AuditPlanFormData = z.infer<typeof auditPlanSchema>;

export function AuditPlanForm() {
  const { toggle } = useToggleStore();
  const { addAlert } = useAlert();
  const { currentPlan } = usePlanningStore();
  
  const [owners, setOwners] = useState<Owner[]>([]);
  const [loading, setLoading] = useState('');

  // Initialize React Hook Form
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AuditPlanFormData>({
    resolver: zodResolver(auditPlanSchema),
    defaultValues: {
      name: "",
      owner_id: "",
      period: "",
      objectives: "",
      summary: "",
    },
  });

  // Update form when currentPlan changes
  useEffect(() => {
    if (currentPlan) {
      reset({
        name: currentPlan.name || "",
        owner_id: currentPlan.owner?.id ? String(currentPlan.owner.id) : "",
        period: currentPlan.period || "",
        objectives: currentPlan.objectives || "",
        summary: currentPlan.summary || "",
      });
    }
  }, [currentPlan, reset]);

  const getAllOwners = useCallback(async () => {
    setLoading('fetch');
    try {
      const response = await Requests.Audit.generalGet("/suggestions/users");
      setOwners(response || []);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading('');
    }
  }, []);

  const onSubmit = async (data: AuditPlanFormData) => {
    setLoading('submit');
    try {
      if (!currentPlan) {
        addAlert({
          type: 'error',
          title: 'Plan Creation Failed',
          description: 'No current plan data to submit.',
          duration: 5000
        });
        setLoading('');
        return;
      }

      // Prepare payload
      const payload = {
        name: data.name,
        owner_id: data.owner_id,
        period: data.period.trim(),
        objectives: data.objectives,
        summary: data.summary,
      };

      const isUpdate = currentPlan?.id && currentPlan.id !== '';

      const res = isUpdate
        ? await Requests.Audit.updatePlan(payload, currentPlan.id as string | number)
        : await Requests.Audit.createPlan(payload);

      if (res == null) {
        addAlert({
          type: 'error',
          title: isUpdate ? 'Plan Update Failed' : 'Plan Creation Failed',
          description: `Failed to ${isUpdate ? 'update' : 'create'} audit plan. Please try again.`,
          duration: 5000
        });
      } else {
        addAlert({
          type: 'success',
          title: isUpdate ? 'Plan Updated' : 'Plan Created',
          description: `Audit plan ${isUpdate ? 'updated' : 'created'} successfully.`,
          duration: 5000
        });
        toggle();
      }
    } catch (error) {
      console.error("Error:", error);
      addAlert({
        type: 'error',
        title: 'Error',
        description: 'An unexpected error occurred. Please try again.',
        duration: 5000
      });
    } finally {
      setLoading('');
    }
  };

  useEffect(() => {
    getAllOwners();
  }, [getAllOwners]);

  return (
    <Accordion
      type="single"
      collapsible
      className="w-full border-2 border-border-muted rounded-lg p-2"
      defaultValue="item-1"
    >
      <AccordionItem value="item-1">
        <AccordionTrigger className="mb-3">
          <div className="flex items-center gap-2">
            <BiFile size={20} />
            Overview
          </div>
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <div className="p-2">
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Inputs */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Plan Name */}
                <div className="flex flex-col">
                  <Label className="text-sm mb-1">Plan Name</Label>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        placeholder="Plan Name"
                        className="border-border-strong focus:border-none border outline-none focus:outline-none"
                      />
                    )}
                  />
                  {errors.name && (
                    <span className="text-xs text-danger mt-1">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Plan Owner */}
                <div className="flex flex-col gap-1">
                  <Controller
                    name="owner_id"
                    control={control}
                    render={({ field }) => (
                      <GlobalSelect
                        label="Plan Owner"
                        placeholder="Select owner..."
                        items={owners.map(o => ({ itemName: o.name, value: String(o.id) }))}
                        value={field.value}
                        onChange={field.onChange}
                        disabled={loading === 'fetch'}
                        loading={loading === 'fetch'}
                      />
                    )}
                  />
                  {errors.owner_id && (
                    <span className="text-xs text-danger mt-1">
                      {errors.owner_id.message}
                    </span>
                  )}
                </div>

                {/* Period */}
                <div className="flex flex-col gap-1">
                  <Label className="text-sm mb-1">
                    Period{" "}
                    <span className="text-xs text-accent-foreground">
                      (YYYY - YYYY ex: 2024 or 2024 - 2025)
                    </span>
                  </Label>
                  <Controller
                    name="period"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        className="border-border-strong"
                        placeholder="YYYY - YYYY ex: 2024 - 2025"
                      />
                    )}
                  />
                  {errors.period && (
                    <span className="text-xs text-danger mt-1">
                      {errors.period.message}
                    </span>
                  )}
                </div>

                {/* Last Updated */}
                <div className="flex flex-col gap-1">
                  <Label className="text-sm mb-1">Last Updated</Label>
                  <Input
                    disabled
                    className="border-border-strong bg-bg-5"
                    placeholder={currentPlan?.updated_at ? new Date(currentPlan.updated_at).toLocaleDateString() : 'N/A'}
                  />
                </div>
              </div>

              {/* Textareas */}
              <div className="grid grid-cols-1 gap-4 mt-4">
                <div className="flex flex-col gap-1">
                  <Label className="text-sm mb-1">Plan Objectives</Label>
                  <Controller
                    name="objectives"
                    control={control}
                    render={({ field }) => (
                      <Textarea
                        {...field}
                        placeholder="Summarize key objectives for the plan"
                        className="h-20 resize-none border-border-strong"
                      />
                    )}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <Label className="text-sm mb-1">Methodology Summary</Label>
                  <Controller
                    name="summary"
                    control={control}
                    render={({ field }) => (
                      <Textarea
                        {...field}
                        placeholder="Describe how risk and strategy drive the plan"
                        className="h-20 resize-none border-border-strong"
                      />
                    )}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 mt-4">
                <Button
                  type="submit"
                  disabled={loading === 'submit'}
                  className={`${
                    loading === 'submit' ? 'bg-success-muted' : 'bg-primary'
                  } text-white gap-2 flex items-center`}
                >
                  <AiOutlineSave />
                  {currentPlan?.id ? 'Save' : 'Create Plan'}
                  {loading === 'submit' && <Spinner />}
                </Button>
              </div>
            </form>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}