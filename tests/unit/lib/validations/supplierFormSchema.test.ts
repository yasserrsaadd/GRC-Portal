import { supplierFormSchema } from "@/lib/validations/suppliers";
import { describe, expect, test } from "@jest/globals";

describe("supplierFormSchema validation", () => {
  test("accepts valid data", () => {
    const valid = {
      name: "ACME Ltd",
      contact: "info@acme.com",
      sector: "Technology",
      annualSpend: "12000",
      companySize: "11-50",
      scope3Category: "Purchased goods & services",
      periodFrom: "2024-01-01",
      periodTo: "2024-12-31",
      goods: "Software services",
    };

    const result = supplierFormSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  test("rejects invalid email", () => {
    const invalid = {
      ...{
        name: "ACME Ltd",
        sector: "Technology",
        annualSpend: "12000",
        companySize: "11-50",
        scope3Category: "Purchased goods & services",
        periodFrom: "2024-01-01",
        periodTo: "2024-12-31",
        goods: "Software services",
      },
      contact: "notanemail",
    };

    const result = supplierFormSchema.safeParse(invalid);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.errors[0].message).toMatch(/Invalid email/i);
    }
  });

  test("rejects invalid spend", () => {
    const invalid = {
      name: "ACME Ltd",
      contact: "info@acme.com",
      sector: "Technology",
      annualSpend: "NaN",
      companySize: "11-50",
      scope3Category: "Purchased goods & services",
      periodFrom: "2024-01-01",
      periodTo: "2024-12-31",
      goods: "Software services",
    };

    const result = supplierFormSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  test("rejects invalid date format", () => {
    const invalid = {
      name: "ACME Ltd",
      contact: "info@acme.com",
      sector: "Technology",
      annualSpend: "1000",
      companySize: "11-50",
      scope3Category: "Purchased goods & services",
      periodFrom: "31-12-2024", 
      periodTo: "2024-12-31",
      goods: "Software services",
    };

    const result = supplierFormSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });
});
