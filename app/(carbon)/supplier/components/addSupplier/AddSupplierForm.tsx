/* eslint-disable no-unused-vars */
"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { useAlertActions } from "@/context/alert-context";
import { companySizes, scope3Categories, sectorOptions } from "@/lib/constants/suppliers";
import {
  SupplierFormInputs,
  SupplierFormValues,
  supplierFormSchema,
  supplierSchema,
} from "@/lib/validations/suppliers";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Cookies from "js-cookie";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { DynamicField, DynamicFieldProps } from "../shared/DynamicField";

export type { SupplierFormInputs, SupplierFormValues };

type SubmitHandler = (values: SupplierFormValues) => void;

type AddSupplierFormProps = {
  onSubmitted: SubmitHandler;
};


export const AddSupplierForm = memo(function AddSupplierForm({
  onSubmitted,
}: AddSupplierFormProps) {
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
  });



  const token = Cookies.get("accessToken");
  const { addAlert } = useAlertActions();

  // memoize lists (prevents recreation on every render)
  const sectors = useMemo(() => sectorOptions, []);
  const sizes = useMemo(() => companySizes, []);
  const scope3 = useMemo(() => scope3Categories, []);

  // loading state for UI (disables buttons while sending)
  const [loading, setLoading] = useState(false);

  // abort controller ref so we can cancel axios request on unmount
  const abortControllerRef = useRef<AbortController | null>(null);

  // cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) abortControllerRef.current.abort();
    };
  }, []);

  //  helper: serialize form values to backend payload
  const buildPayload = useCallback((values: SupplierFormInputs) => {
    return {
      name: values.name || null,
      email: values.contact || null,
      category: values.scope3Category || null,
      region: "cairo",
      sector: values.sector || null,
      service: values.goods || null,
      from_contact_date: values.periodFrom || null,
      to_contact_date: values.periodTo || null,
    };
  }, []);

  //  submit handler
  const submit = form.handleSubmit(async (formValues) => {
    const result = supplierSchema.safeParse(formValues);
    if (!result.success) {
      const flat = result.error.flatten();
      const firstFieldMsg =
        Object.values(flat.fieldErrors).flat().filter(Boolean)[0] as string | undefined;
      const message = firstFieldMsg || flat.formErrors?.[0] || "Please fix the highlighted fields.";

      addAlert({
        type: "warning",
        title: "Validation error",
        description: message,
        duration: 5000,
      });
      return;
    }

    const payload = buildPayload(formValues);
    const ENDPOINT = "https://apigetaway-staging.sustaingrc.com/carbon-system/suppliers/";
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setLoading(true);
      const resp = await axios.post(ENDPOINT, payload, {
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });

      if (resp.status >= 200 && resp.status < 300) {
        onSubmitted(result.data);
        form.reset();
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
        const msg = err.response?.data?.message || `Request failed: ${err.response.status}`;
        addAlert({
          type: "error",
          title: "Error",
          description: String(msg),
          duration: 6000,
        });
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

  // reset handler
  const onReset = useCallback(() => form.reset(), [form]);

  const fieldsConfig: ReadonlyArray<DynamicFieldProps<SupplierFormInputs>> = [
    {
      name: "name",
      label: "Name",
      kind: "text",
      placeholder: "Enter supplier name",
      formControlClassName: "border border-strong",
    },
    {
      name: "contact",
      label: "Contact",
      kind: "email",
      placeholder: "Enter contact email",
      description: "Optional",
    },
    {
      name: "sector",
      label: "Sector",
      kind: "select",
      placeholder: "Select sector",
      options: sectors,
    },
    {
      name: "annualSpend",
      label: "Annual Spend",
      kind: "text",
      placeholder: "Optional",
      description: "e.g. 125000",
      inputProps: { inputMode: "numeric" },
    },
    {
      name: "companySize",
      label: "Company size",
      kind: "select",
      placeholder: "Enter company size",
      options: sizes,
    },
    {
      name: "scope3Category",
      label: "Scope 3 category",
      kind: "select",
      placeholder: "Select category",
      options: scope3,
    },
    {
      name: "periodFrom",
      label: "Period From",
      kind: "date",
      placeholder: "dd/MM/YYYY",
    },
    {
      name: "periodTo",
      label: "Period To",
      kind: "date",
      placeholder: "dd/MM/YYYY",
    },
    {
      name: "goods",
      label: "Type of Goods/Services",
      kind: "textarea",
      placeholder: "e.g., Steel components, Cloud services",
      className: "md:col-span-2",
    },
  ];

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

            {/* Footer Row */}
            <div className="md:col-span-2 flex items-center justify-between gap-3 pt-2">
              <div className="flex gap-2 ml-auto">
                <Button
                className="bg-yellow-600 text-white cursor-pointer"
                  type="button"
                  variant="secondary"
                  onClick={onReset}
                  disabled={loading}
                >
                  Reset
                </Button>
                <Button
                  type="submit"
                  className="text-white bg-accent cursor-pointer"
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
