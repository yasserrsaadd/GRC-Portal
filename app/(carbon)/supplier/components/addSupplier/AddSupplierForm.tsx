/* eslint-disable no-unused-vars */
"use client";
import { companySizes, scope3Categories, sectorOptions } from "@/lib/constants/suppliers";
import {
  SupplierFormInputs,
  SupplierFormValues,
  supplierFormSchema,
  supplierSchema,
} from "@/lib/validations/suppliers";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { memo, useMemo } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { FaCloudUploadAlt } from "react-icons/fa";

export type { SupplierFormInputs, SupplierFormValues };

type SubmitHandler = (values: SupplierFormValues) => void;

type AddSupplierFormProps = {
  onSubmitted: SubmitHandler;
};

/** -------------------------------------------------------
 *  Helpers & shared styles
 *  ----------------------------------------------------- */
const inputBorder = (hasError?: boolean) =>
  `border-2 ${hasError ? "border-destructive" : "border-input"}`;

const fieldItemBase = "space-y-2";
const errorText = "text-xs text-destructive";

const Helper: React.FC<{ hasError: boolean; description?: React.ReactNode }> = ({
  hasError,
  description,
}) => (
  <div className="mt-1 min-h-[1rem] text-xs">
    {hasError ? (
      <FormMessage className={errorText} />
    ) : description ? (
      <FormDescription className="text-muted-foreground">{description}</FormDescription>
    ) : null}
  </div>
);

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

  const { errors } = form.formState;

  const sectors = useMemo(() => sectorOptions, []);
  const sizes = useMemo(() => companySizes, []);
  const scope3 = useMemo(() => scope3Categories, []);

  const submit = form.handleSubmit((formValues) => {
    const result = supplierSchema.safeParse(formValues);
    if (!result.success) return;
    onSubmitted(result.data);
  });

  return (
    <Card className="border border-muted/60 shadow-sm">
      <CardHeader className="">
        <CardTitle className="text-lg">Add New Supplier</CardTitle>
      </CardHeader>
      <Separator />
      <CardContent className="">
        <Form {...form}>
          <form onSubmit={submit} className="grid grid-cols-1 gap-x-6 gap-y-2 md:grid-cols-2">
            {/* Name */}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className={fieldItemBase}>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter supplier name"
                      {...field}
                      className={inputBorder(!!errors.name)}
                    />
                  </FormControl>
                  <Helper hasError={!!errors.name} />
                </FormItem>
              )}
            />

            {/* Contact */}
            <FormField
              control={form.control}
              name="contact"
              render={({ field }) => (
                <FormItem className={fieldItemBase}>
                  <FormLabel>Contact</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="Enter contact email"
                      {...field}
                      className={inputBorder(!!errors.contact)}
                    />
                  </FormControl>
                  <Helper hasError={!!errors.contact} description="Optional" />
                </FormItem>
              )}
            />

            {/* Sector */}
            <FormField
              control={form.control}
              name="sector"
              render={({ field }) => (
                <FormItem className={fieldItemBase}>
                  <FormLabel>Sector</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className={`${inputBorder(!!errors.sector)} w-full`}>
                        <SelectValue placeholder="Select sector" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-white text-foreground shadow-md">
                      {sectors.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Helper hasError={!!errors.sector} />
                </FormItem>
              )}
            />

            {/* Annual Spend */}
            <FormField
              control={form.control}
              name="annualSpend"
              render={({ field }) => (
                <FormItem className={fieldItemBase}>
                  <FormLabel>Annual Spend</FormLabel>
                  <FormControl>
                    <Input
                      inputMode="numeric"
                      placeholder="Optional"
                      {...field}
                      className={inputBorder(!!errors.annualSpend)}
                    />
                  </FormControl>
                  <Helper hasError={!!errors.annualSpend} description="e.g. 125000" />
                </FormItem>
              )}
            />

            {/* Company size */}
            <FormField
              control={form.control}
              name="companySize"
              render={({ field }) => (
                <FormItem className={fieldItemBase}>
                  <FormLabel>Company size</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className={`${inputBorder(!!errors.companySize)} w-full`}>
                        <SelectValue placeholder="Enter company size" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-white text-foreground shadow-md">
                      {sizes.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Helper hasError={!!errors.companySize} />
                </FormItem>
              )}
            />

            {/* Scope 3 category */}
            <FormField
              control={form.control}
              name="scope3Category"
              render={({ field }) => (
                <FormItem className={fieldItemBase}>
                  <FormLabel>Scope 3 category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className={`${inputBorder(!!errors.scope3Category)} w-full`}>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-white text-foreground shadow-md">
                      {scope3.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Helper hasError={!!errors.scope3Category} />
                </FormItem>
              )}
            />

            {/* Period From */}
            <FormField
              control={form.control}
              name="periodFrom"
              render={({ field }) => (
                <FormItem className={fieldItemBase}>
                  <FormLabel>Period From</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      placeholder="dd/MM/YYYY"
                      {...field}
                      className={inputBorder(!!errors.periodFrom)}
                    />
                  </FormControl>
                  <Helper hasError={!!errors.periodFrom} />
                </FormItem>
              )}
            />

            {/* Period To */}
            <FormField
              control={form.control}
              name="periodTo"
              render={({ field }) => (
                <FormItem className={fieldItemBase}>
                  <FormLabel>Period To</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      placeholder="dd/MM/YYYY"
                      {...field}
                      className={inputBorder(!!errors.periodTo)}
                    />
                  </FormControl>
                  <Helper hasError={!!errors.periodTo} />
                </FormItem>
              )}
            />

            {/* Goods/Services */}
            <FormField
              control={form.control}
              name="goods"
              render={({ field }) => (
                <FormItem className={`${fieldItemBase} md:col-span-2`}>
                  <FormLabel>Type of Goods/Services</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Steel components, Cloud services"
                      {...field}
                      className={inputBorder(!!errors.goods)}
                    />
                  </FormControl>
                  <Helper hasError={!!errors.goods} />
                </FormItem>
              )}
            />

            {/* Footer Row */}
            <div className="md:col-span-2 flex items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <FaCloudUploadAlt className="h-4 w-4" />
                <span className="text-sm">Import CSV</span>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => form.reset()}
                >
                  Reset
                </Button>
                <Button type="submit">Add Supplier</Button>
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
});
