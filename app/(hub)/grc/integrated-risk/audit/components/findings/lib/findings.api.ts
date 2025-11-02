import type { EngagementItem } from "./schemas/findings.schema";

export async function getEngagementTree(): Promise<EngagementItem[]> {
    return [
        {
            id: "2024",
            year: 2024,
            title: "2024 Engagements",
            children: [
                { id: "hr-2024a", year: 2024, title: "HR Payroll Review 2024A" },
                { id: "fin-2024", year: 2024, title: "Finance Controls 2024" },
            ],
        },
        { id: "2025", year: 2025, title: "2025 Engagements" },
    ];
}


export async function createFinding(input: any) {
    return { id: "F-00123", ...input };
}