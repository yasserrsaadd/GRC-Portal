/* eslint-disable no-unused-vars */
"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { useAlertActions } from "@/context/alert-context";
import { companySizes, scope3Categories, sectorOptions } from "@/lib/constants/suppliers";
import {
  type SupplierFormInputs,
  type SupplierFormValues,
  supplierFormSchema,
  supplierSchema,
} from "@/lib/validations/suppliers";
import { api } from "../../lib/api";
import { invalidateSuppliers } from "../../lib/supplier-events";
import { DynamicField, type DynamicFieldProps } from "../shared/DynamicField";

export type { SupplierFormInputs, SupplierFormValues };

type SubmitHandler = (values: SupplierFormValues) => void;

type AddSupplierFormProps = { onSubmitted: SubmitHandler };

const getDefaultRegion = () =>
  (process.env.NEXT_PUBLIC_DEFAULT_REGION || "cairo").trim();

export const AddSupplierForm = memo(function AddSupplierForm({ onSubmitted }: AddSupplierFormProps) {
  const form = useForm<SupplierFormInputs>({
    resolver: zodResolver(supplierFormSchema),
    defaultValues: {
      name: "",
      contact: "",
      sector: "",
      annualSpend: "",
      companySize: "",
      scope3Category: "",
      periodFrom: "",
      periodTo: "",
      goods: "",
    },
    mode: "onBlur",
    shouldFocusError: true,
  });

  const { addAlert } = useAlertActions();
  const [loading, setLoading] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  const buildPayload = useCallback((values: SupplierFormValues) => {
    return {
      name: values.name ?? null,
      email: values.contact ?? null,
      category: values.scope3Category ?? null,
      region: getDefaultRegion(),
      sector: values.sector ?? null,
      service: values.goods ?? null,
      from_contact_date: values.periodFrom ?? null,
      to_contact_date: values.periodTo ?? null,
    };
  }, []);

  const submit = form.handleSubmit(async (formValues) => {
    const parsed = supplierSchema.safeParse(formValues);
    if (!parsed.success) {
      const flat = parsed.error.flatten();
      const firstFieldMsg =
        (Object.values(flat.fieldErrors).flat().filter(Boolean)[0] as string | undefined) ||
        flat.formErrors?.[0];
      const message = firstFieldMsg || "Please fix the highlighted fields.";
      addAlert({ type: "warning", title: "Validation error", description: message, duration: 5000 });
      return;
    }

    const payload = buildPayload(parsed.data);
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setLoading(true);
      const resp = await api.post("suppliers/", payload, { signal: controller.signal });

      if (resp.status >= 200 && resp.status < 300) {
        onSubmitted(parsed.data);
        form.reset(); 
        invalidateSuppliers();
        addAlert({
          type: "success",
          title: "Supplier added",
          description: "Supplier added successfully.",
          duration: 3000,
        });
      } else {
        addAlert({
          type: "error",
          title: "Request failed",
          description: `Server returned status ${resp.status}.`,
          duration: 5000,
        });
      }
    } catch (err: any) {
      if (axios.isCancel?.(err) || err?.name === "CanceledError") {
        console.warn("Request cancelled:", err?.message || err);
      } else if (err?.response) {
        const d = err.response?.data || {};
        const msg =
          d?.message ||
          d?.detail ||
          d?.error ||
          err.response?.statusText ||
          `Request failed: ${err.response?.status}`;
        addAlert({ type: "error", title: "Error", description: String(msg), duration: 6000 });
      } else {
        addAlert({
          type: "error",
          title: "Network error",
          description: String(err?.message || err),
          duration: 6000,
        });
      }
      console.error(err);
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  });

  const onReset = useCallback(() => form.reset(), [form]);

  const sectors = useMemo(() => sectorOptions, []);
  const sizes = useMemo(() => companySizes, []);
  const scope3 = useMemo(() => scope3Categories, []);

  
  const errors = form.formState.errors;

  const fieldsConfig: ReadonlyArray<DynamicFieldProps<SupplierFormInputs>> = useMemo(() => ([
    {
      name: "name",
      label: "Name",
      kind: "text",
      placeholder: "Enter supplier name",
      formControlClassName: "border border-strong",
      inputProps: {
        "aria-invalid": !!errors.name,
        "aria-describedby": "name-desc",
        id: "supplier-name",
      },
      description: undefined,
    },
    {
      name: "contact",
      label: "Contact",
      kind: "email",
      placeholder: "Enter contact email",
      description: "Optional",
      inputProps: {
        "aria-invalid": !!errors.contact,
        "aria-describedby": "contact-desc",
        id: "supplier-contact",
      },
    },
    {
      name: "sector",
      label: "Sector",
      kind: "select",
      placeholder: "Select sector",
      options: sectors,
      inputProps: {
        "aria-invalid": !!errors.sector,
        id: "supplier-sector",
      },
    },
    {
      name: "annualSpend",
      label: "Annual Spend",
      kind: "text",
      placeholder: "Optional",
      description: "e.g. 125000",
      inputProps: {
        inputMode: "numeric",
        "aria-invalid": !!errors.annualSpend,
        "aria-describedby": "annualSpend-desc",
        id: "supplier-annualSpend",
      },
    },
    {
      name: "companySize",
      label: "Company size",
      kind: "select",
      placeholder: "Enter company size",
      options: sizes,
      inputProps: {
        "aria-invalid": !!errors.companySize,
        id: "supplier-companySize",
      },
    },
    {
      name: "scope3Category",
      label: "Scope 3 category",
      kind: "select",
      placeholder: "Select category",
      options: scope3,
      inputProps: {
        "aria-invalid": !!errors.scope3Category,
        id: "supplier-scope3Category",
      },
    },
    {
      name: "periodFrom",
      label: "Period From",
      kind: "date",
      placeholder: "dd/MM/YYYY",
      inputProps: {
        "aria-invalid": !!errors.periodFrom,
        id: "supplier-periodFrom",
      },
    },
    {
      name: "periodTo",
      label: "Period To",
      kind: "date",
      placeholder: "dd/MM/YYYY",
      inputProps: {
        "aria-invalid": !!errors.periodTo,
        id: "supplier-periodTo",
      },
    },
    {
      name: "goods",
      label: "Type of Goods/Services",
      kind: "textarea",
      placeholder: "e.g., Steel components, Cloud services",
      className: "md:col-span-2",
      inputProps: {
        "aria-invalid": !!errors.goods,
        id: "supplier-goods",
      },
    },
  ]), [errors.annualSpend, errors.companySize, errors.contact, errors.goods, errors.name, errors.periodFrom, errors.periodTo, errors.scope3Category, errors.sector, scope3, sectors, sizes]);

  return (
    <Card className="border border-strong shadow-sm gap-3">
      <CardHeader>
        <CardTitle className="text-lg">Add New Supplier</CardTitle>
      </CardHeader>
      <Separator />
      <CardContent>
        <Form {...form}>
          <form onSubmit={submit} className="grid grid-cols-1 gap-x-6 gap-y-2 md:grid-cols-2">
            {fieldsConfig.map((cfg, i) => (
              <DynamicField<SupplierFormInputs> key={i} {...cfg} />
            ))}

            <div className="md:col-span-2 flex items-center justify-between gap-3 pt-2">
              <div className="flex gap-2 ml-auto">
                <Button
                  className="bg-yellow-600 hover:bg-yellow-600/80 text-white cursor-pointer"
                  type="button"
                  variant="secondary"
                  onClick={onReset}
                  disabled={loading}
                >
                  Reset
                </Button>
                <Button
                  type="submit"
                  className="text-white bg-primary cursor-pointer"
                  disabled={loading}
                >
                  {loading ? "Adding…" : "Add Supplier"}
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
});
