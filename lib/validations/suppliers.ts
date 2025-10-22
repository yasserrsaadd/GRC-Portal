import { z } from "zod";


const parseNumber = (raw: string) => {
  const cleaned = raw.replace(/\s+/g, "").replace(/,/g, "");
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
};

const inputShape = {
  name: z.string().trim().min(2, "Supplier name is required"),

  contact: z
    .string()
    .trim()
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
      message: "Valid email required",
    }),

  sector: z.string().trim().min(1, "Select a sector"),

  annualSpend: z.string().trim().optional(),

  companySize: z.string().trim().min(1, "Company size required"),

  scope3Category: z.string().trim().min(1, "Select a category"),

  periodFrom: z.string().trim().min(1, "Period from is required"),
  periodTo: z.string().trim().min(1, "Period to is required"),

  goods: z.string().trim().min(3, "Add at least one good/service"),
} satisfies Record<string, z.ZodTypeAny>;

export const supplierFormSchema = z
  .object(inputShape)
  .strict()
  .superRefine((val, ctx) => {
    const from = new Date(val.periodFrom as string);
    const to = new Date(val.periodTo as string);

    if (Number.isNaN(from.getTime())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["periodFrom"],
        message: "Invalid date",
      });
    }
    if (Number.isNaN(to.getTime())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["periodTo"],
        message: "Invalid date",
      });
    }
    if (!Number.isNaN(from.getTime()) && !Number.isNaN(to.getTime()) && to < from) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["periodTo"],
        message: "Period To must be after or equal to Period From",
      });
    }
  });

const outputShape = {
  ...inputShape,

  contact: z
    .string()
    .trim()
    .transform((v) => (v === "" ? undefined : v))
    .optional(),

  annualSpend: z
    .string()
    .trim()
    .optional()
    .transform((v) => {
      if (!v) return undefined;
      const n = parseNumber(v);
      return Number.isFinite(n) ? n : NaN;
    })
    .refine((v) => v === undefined || (!Number.isNaN(v) && v >= 0), {
      message: "Annual spend must be a positive number",
    }),
} satisfies Record<string, z.ZodTypeAny>;

export const supplierSchema = z
  .object(outputShape)
  .strict()
  .superRefine((val, ctx) => {
    const from = new Date(val.periodFrom as string);
    const to = new Date(val.periodTo as string);
    if (!Number.isNaN(from.getTime()) && !Number.isNaN(to.getTime()) && to < from) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["periodTo"],
        message: "Period To must be after or equal to Period From",
      });
    }
  });

/* ========= Types ========= */
export type SupplierFormInputs = z.infer<typeof supplierFormSchema>;
export type SupplierFormValues = z.infer<typeof supplierSchema>;
