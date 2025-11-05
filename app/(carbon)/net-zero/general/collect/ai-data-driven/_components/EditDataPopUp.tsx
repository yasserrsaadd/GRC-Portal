"use client";

import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAiDataDrivenStore } from "@/lib/stores/useAiDataDrivenStore";
import { BillingData } from "@/lib/types/collect.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { RiEdit2Line } from "react-icons/ri";
import { toast } from "sonner";
import * as z from "zod";


// Define the schema for form validation using zod
const formSchema = z.object({
  "Billing Period": z.string().min(1, "Billing Period is required"),
  "Cost per kWh": z.coerce.number().min(0, "Must be a positive number"),
  "Customer Number": z.string().min(1, "Customer Number is required"),
  "Statement Date": z.string().min(1, "Statement Date is required"),
  "Total Energy Cost (excl. VAT)": z.coerce
    .number()
    .min(0, "Must be a positive number"),
  "Total Energy Cost (incl. VAT)": z.coerce
    .number()
    .min(0, "Must be a positive number"),
  "Total kWh Consumed": z.coerce.number().min(0, "Must be a positive number"),
});

// Define the inputs for mapping
const inputs = [
  {
    name: "Billing Period",
    label: "Billing Period",
    placeholder: "Enter your billing period",
  },
  {
    name: "Cost per kWh",
    label: "Cost per kWh",
    placeholder: "Enter your cost per kWh",
  },
  {
    name: "Customer Number",
    label: "Customer Number",
    placeholder: "Enter your customer number",
  },
  {
    name: "Statement Date",
    label: "Statement Date",
    placeholder: "Enter your statement date",
  },
  {
    name: "Total Energy Cost (excl. VAT)",
    label: "Total Energy Cost (excl. VAT)",
    placeholder: "Enter total cost (excl. VAT)",
  },
  {
    name: "Total Energy Cost (incl. VAT)",
    label: "Total Energy Cost (incl. VAT)",
    placeholder: "Enter total cost (incl. VAT)",
  },
  {
    name: "Total kWh Consumed",
    label: "Total kWh Consumed",
    placeholder: "Enter total kWh consumed",
  },
] as const; // Use 'as const' for type safety

interface EditDataPopUpProps {
  data: BillingData;
  id: string | number;
}

export default function EditDataPopUp({ data, id }: EditDataPopUpProps) {
  const [opened, setOpened] = useState(false);
const { updateLoading: loading, handleUpdateData } = useAiDataDrivenStore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      "Billing Period": data?.["Billing Period"] || "",
      "Cost per kWh": data?.["Cost per kWh"] || 0,
      "Customer Number": data?.["Customer Number"] || "",
      "Statement Date": data?.["Statement Date"] || "",
      "Total Energy Cost (excl. VAT)":
        data?.["Total Energy Cost (excl. VAT)"] || 0,
      "Total Energy Cost (incl. VAT)":
        data?.["Total Energy Cost (incl. VAT)"] || 0,
      "Total kWh Consumed": data?.["Total kWh Consumed"] || 0,
    },
  });

  // Reset form values when 'data' prop changes
  useEffect(() => {
    if (data) {
      form.reset({
        "Billing Period": data["Billing Period"],
        "Cost per kWh": data["Cost per kWh"],
        "Customer Number": data["Customer Number"],
        "Statement Date": data["Statement Date"],
        "Total Energy Cost (excl. VAT)": data["Total Energy Cost (excl. VAT)"],
        "Total Energy Cost (incl. VAT)": data["Total Energy Cost (incl. VAT)"],
        "Total kWh Consumed": data["Total kWh Consumed"],
      });
    }
  }, [data, form]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await handleUpdateData(values, id);
      setOpened(false); // Close dialog on successful update
    } catch (error) {
        console.error('Update failed:', error);
        const msg = (error as any)?.message ?? "Failed to update data";
        toast.error(msg);
        // Keep dialog open so user can retry
    }
  };

  return (
    <Dialog open={opened} onOpenChange={setOpened}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          disabled={loading}
          className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700"
        >
          {loading ? (
            <Spinner />
          ) : (
            <RiEdit2Line className="h-4 w-4" />
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Edit Data</DialogTitle>
        </DialogHeader>
        {data ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <ScrollArea className="max-h-[70vh] p-1">
                <div className="grid md:grid-cols-2 gap-4 w-full p-4">
                  {inputs.map(({ name, label, placeholder }) => (
                    <FormField
                      key={name}
                      control={form.control}
                      name={name}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{label}</FormLabel>
                          <FormControl>
                            <Input
                              placeholder={placeholder}
                              {...field}
                              type={
                                typeof form.getValues(name) === "number"
                                  ? "number"
                                  : "text"
                              }
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              </ScrollArea>
              <DialogFooter className="mt-4 pr-4">
                <DialogClose asChild>
                  <Button type="button" variant="outline" disabled={loading}>
                    Cancel
                  </Button>
                </DialogClose>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-primary hover:bg-[#37868F]"
                >
                  {loading && (
                    <Spinner />
                  )}
                  Submit
                </Button>
              </DialogFooter>
            </form>
          </Form>
        ) : (
          <Spinner />
        )}
      </DialogContent>
    </Dialog>
  );
}
