/* eslint-disable no-unused-vars */
"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import * as React from "react";
import { useCallback, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { FaSpinner } from "react-icons/fa";
import { FiEdit2 } from "react-icons/fi";
import { z } from "zod";

import type { Supplier as SupplierModel } from "../../lib/types";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAlertActions } from "@/context/alert-context";
import { api } from "../../lib/api";
import { invalidateSuppliers } from "../../lib/supplier-events";
import { ActionIcon } from "./ActionIcon";

const editSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email"),
  region: z.string().optional(),
  sector: z.string().optional(),
});
type EditForm = z.infer<typeof editSchema>;

type EditPayload = {
  name: string;
  email: string;
  region?: string;
  sector?: string;
};

export const EditSupplierAction = React.memo(function EditSupplierAction({
  supplier,
  onUpdated,
}: {
  supplier: SupplierModel;
  onUpdated?: (s: SupplierModel) => void;
}) {
  const [open, setOpen] = useState(false);
  const { addAlert } = useAlertActions();

  const defaultValues = useMemo<EditForm>(
    () => ({
      name: supplier.name,
      email: supplier.contact,
      region: supplier.region ?? "",
      sector: supplier.sector ?? "",
    }),
    [supplier.contact, supplier.name, supplier.region, supplier.sector]
  );

  const form = useForm<EditForm>({
    resolver: zodResolver(editSchema),
    defaultValues,
    mode: "onBlur",
  });

  const [loading, setLoading] = useState(false);

  const buildPayload = useCallback(
    (v: EditForm): EditPayload => ({
      name: v.name,
      email: v.email,
      region: v.region,
      sector: v.sector,
    }),
    []
  );

  const submit = form.handleSubmit(
    useCallback(
      async (values: EditForm) => {
        setLoading(true);
        try {
          const payload = buildPayload(values);
          const { data } = await api.patch<SupplierModel>(`/suppliers/${supplier.id}`, payload);

          addAlert({
            type: "success",
            title: "Updated",
            description: "Supplier updated successfully.",
            duration: 3000,
          });

          onUpdated?.(data);
          invalidateSuppliers();
          setOpen(false);
        } catch (e: unknown) {
          const err = e as { response?: { data?: { message?: string } }; message?: string };
          addAlert({
            type: "error",
            title: "Update failed",
            description: err?.response?.data?.message ?? err?.message ?? "Please try again.",
            duration: 4000,
          });
        } finally {
          setLoading(false);
        }
      },
      [addAlert, buildPayload, onUpdated, supplier.id]
    )
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <ActionIcon label="Edit" className="text-blue-600">
          <FiEdit2 className="h-4 w-4" />
        </ActionIcon>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle>Edit supplier</DialogTitle>
          <DialogDescription>Update supplier details and save changes.</DialogDescription>
        </DialogHeader>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="space-y-4"
        >
          <div className="grid gap-3">
            <div className="flex flex-col gap-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" {...form.register("name")} />
            </div>

            <div className="flex flex-col gap-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-y-2">
                <Label htmlFor="region">Region</Label>
                <Input id="region" {...form.register("region")} />
              </div>
              <div className="flex flex-col gap-y-2">
                <Label htmlFor="sector">Sector</Label>
                <Input id="sector" {...form.register("sector")} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-[#07838f] hover:bg-[#07838f]/60 cursor-pointer text-white transition-colors duration-200"
            >
              {loading ? <FaSpinner className="h-4 w-4 animate-spin" aria-label="Saving…" /> : "Save"}
            </Button>
          </div>
        </motion.form>
      </DialogContent>
    </Dialog>
  );
});
