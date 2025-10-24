
import { z } from "zod";

/* =================== Constants =================== */
export const sectorOptions = [
  "Manufacturing",
  "Technology",
  "Logistics",
  "Energy",
  "Services",
] as const;

export const companySizes = ["1-10", "11-50", "51-200", "201-1k", "1k+"] as const;

export const scope3Categories = [
  "Purchased goods & services",
  "Capital goods",
  "Fuel & energy related",
  "Upstream transport",
  "Waste",
] as const;

/* =================== Helpers: Date validation without unsafe new Date =================== */

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DMY_DATE_RE = /^\d{2}\/\d{2}\/\d{4}$/;

function isValidISO(dateStr: string): boolean {
  if (!ISO_DATE_RE.test(dateStr)) return false;
  const [y, m, d] = dateStr.split("-").map((n) => Number(n));
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function isValidDMY(dateStr: string): boolean {
  if (!DMY_DATE_RE.test(dateStr)) return false;
  const [dd, mm, yyyy] = dateStr.split("/").map((n) => Number(n));
  const dt = new Date(Date.UTC(yyyy, mm - 1, dd));
  return (
    dt.getUTCFullYear() === yyyy &&
    dt.getUTCMonth() === mm - 1 &&
    dt.getUTCDate() === dd
  );
}

function isValidAllowedDateFormat(s: string): boolean {
  if (s.trim() === "") return true;
  return isValidISO(s) || isValidDMY(s);
}

/* =================== Types kept as-is =================== */

export type SupplierFormInputs = {
  name: string;
  contact: string;      
  sector: string;        
  annualSpend: string;   
  companySize: string;    
  scope3Category: string; 
  periodFrom: string;     
  periodTo: string;       
  goods: string;
};

export type SupplierFormValues = SupplierFormInputs;

/* =================== Schemas =================== */

const nonEmptyTrimmed = (min = 1) =>
  z
    .string()
    .trim()
    .min(min, "This field is required");

const optionalSelectFrom =
  <T extends readonly string[]>(opts: T) =>
  z
    .string()
    .trim()
    .optional()
    .refine((v) => v === undefined || (v !== "" && (opts as readonly string[]).includes(v)), {
      message: "Invalid option",
    });

const requiredSelectFrom =
  <T extends readonly string[]>(opts: T) =>
  z
    .string()
    .trim()
    .refine((v) => v !== "" && (opts as readonly string[]).includes(v), {
      message: "Invalid option",
    });

const optionalEmail = z
  .string()
  .trim()
  .optional()
  .refine(
    (v) => v === undefined || v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    { message: "Invalid email address" }
  );


const optionalNumericString = z
  .string()
  .trim()
  .optional()
  .refine(
    (v) => v === undefined || v === "" || !Number.isNaN(Number(v)),
    { message: "Must be a valid number" }
  );


const optionalDateString = z
  .string()
  .trim()
  .optional()
  .refine((v) => (v === undefined || v === "" ? true : isValidAllowedDateFormat(v)), {
    message: "Date must be ISO (YYYY-MM-DD) or dd/MM/YYYY",
  });

export const supplierFormSchema = z
  .object({
    name: nonEmptyTrimmed(2),
    contact: optionalEmail, 
    sector: requiredSelectFrom(sectorOptions),
    annualSpend: optionalNumericString,
    companySize: optionalSelectFrom(companySizes),
    scope3Category: optionalSelectFrom(scope3Categories),
    periodFrom: optionalDateString,
    periodTo: optionalDateString,
    goods: z.string().trim().optional(),
  })
  .superRefine((data, ctx) => {

    const { periodFrom, periodTo } = data;
    if (periodFrom && periodTo) {

      const toIsoParts = (s: string): [number, number, number] | null => {
        if (isValidISO(s)) {
          const [y, m, d] = s.split("-").map(Number);
          return [y, m, d];
        }
        if (isValidDMY(s)) {
          const [dd, mm, yyyy] = s.split("/").map(Number);
          return [yyyy, mm, dd];
        }
        return null;
      };
      const a = toIsoParts(periodFrom);
      const b = toIsoParts(periodTo);
      if (a && b) {
        const aKey = a[0] * 10_000 + a[1] * 100 + a[2];
        const bKey = b[0] * 10_000 + b[1] * 100 + b[2];
        if (aKey > bKey) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["periodTo"],
            message: "End date must be after start date",
          });
        }
      }
    }
  });


export const supplierSchema = supplierFormSchema;
