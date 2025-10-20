"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import * as React from "react";
import { useForm } from "react-hook-form";
import { FiMail } from "react-icons/fi";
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
import { Textarea } from "@/components/ui/textarea";
import { useAlertActions } from "@/context/alert-context";
import { api } from "../../lib/api";
import { invalidateSuppliers } from "../../lib/supplier-events";
import { ActionIcon } from "./ActionIcon";

const emailSchema = z.object({
  to: z.string().email(),
  subject: z.string().min(2),
  body: z.string().min(2),
});
type EmailForm = z.infer<typeof emailSchema>;

export function SendEmailAction({ supplier }: { supplier: SupplierModel }) {
  const [open, setOpen] = React.useState(false);
  const { addAlert } = useAlertActions();

  const form = useForm<EmailForm>({
    resolver: zodResolver(emailSchema),
    defaultValues: { to: supplier.contact, subject: "", body: "" },
  });

  const [sending, setSending] = React.useState(false);

  const submit = form.handleSubmit(async (values) => {
    setSending(true);
    try {
      await api.post(`/suppliers/send-email/${supplier.id}`, values);
      addAlert({
        type: "success",
        title: "Email sent",
        description: `Message sent to ${supplier.name}.`,
        duration: 3000,
      });
      invalidateSuppliers();
      setOpen(false);
    } catch (e: any) {
      addAlert({
        type: "error",
        title: "Send failed",
        description: e?.response?.data?.message ?? "Please try again.",
        duration: 4000,
      });
    } finally {
      setSending(false);
    }
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <ActionIcon label="Send email" className="text-green-600">
          <FiMail className="h-4 w-4" />
        </ActionIcon>
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg bg-bg-3">
        <DialogHeader>
          <DialogTitle>Send email</DialogTitle>
          <DialogDescription>Send a quick message to the supplier.</DialogDescription>
        </DialogHeader>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="space-y-4"
        >
          <div className="grid gap-3">
            <div>
              <Label htmlFor="to">To</Label>
              <Input id="to" type="email" {...form.register("to")} />
            </div>
            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" {...form.register("subject")} />
            </div>
            <div>
              <Label htmlFor="body">Message</Label>
              <Textarea id="body" rows={6} {...form.register("body")} />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={sending}>
              {sending ? "Sending..." : "Send"}
            </Button>
          </div>
        </motion.form>
      </DialogContent>
    </Dialog>
  );
}
