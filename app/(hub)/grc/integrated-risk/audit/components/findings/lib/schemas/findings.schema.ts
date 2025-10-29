
import { z } from "zod";

// Priority Enum
export const priorityEnum = z.enum(["Low", "Medium", "High", "Critical"]);

// Finding Schema
export const FindingInputSchema = z.object({
    findingId: z.string().min(1, "Required"),
    engagementId: z.string().min(1, "Required"),
    relatedControlId: z.string().nullable().optional(),
    criteria: z.string().min(1, "Required"),
    condition: z.string().min(1, "Required"),
    cause: z.string().min(1, "Required"),
    consequence: z.string().min(1, "Required"),
    priority: priorityEnum.default("High"),
    owner: z.string().min(1, "Required"),
    dueDate: z.string().nullable().optional(),
    rcaSummary: z.string().default(""),
});

export type FindingFormValues = z.input<typeof FindingInputSchema>;

export type Finding = z.output<typeof FindingInputSchema>;

// Engagement type
export type EngagementItem = {
    id: string;
    year: number;
    title: string;
    children?: EngagementItem[];
};
