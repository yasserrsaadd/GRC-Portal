"use client";

import { create } from "zustand";
import type { AppetiteStatus, HeatCell, RiskRow } from "./types";

interface RiskState {
    risks: RiskRow[];
    heatmap: HeatCell[];
    selectedCellId?: string;
    appetiteFilter: AppetiteStatus | "all";

    setSelectedCellId: (id?: string) => void;
    setAppetiteFilter: (status: AppetiteStatus | "all") => void;
}

const MOCK_RISKS: RiskRow[] = [
    {
        id: "RISK029",
        event: "Supplier Lead Time Variation",
        likelihood: 5,
        impact: 5,
        score: 25,
        appetite: "outside",
        owner: "Mrs. Jane Cornhill (Manager)",
        startDate: "10 Nov 25",
        dueDate: "19 Nov 25",
    },
    {
        id: "RISK030",
        event: "Unrealistic Order Volume Forecast",
        likelihood: 4,
        impact: 5,
        score: 20,
        appetite: "review",
        owner: "John Smith (Planner)",
        startDate: "10 Nov 25",
        dueDate: "18 Nov 25",
    },
    {
        id: "RISK032",
        event: "Customs Declaration Reporting",
        likelihood: 2,
        impact: 4,
        score: 8,
        appetite: "within",
        owner: "Sam Lee (Logistics)",
        startDate: "12 Nov 25",
        dueDate: "22 Nov 25",
    },
    {
        id: "RISK034",
        event: "Carbon Emissions Reporting",
        likelihood: 3,
        impact: 5,
        score: 15,
        appetite: "review",
        owner: "Sara Ali (ESG)",
        startDate: "13 Nov 25",
        dueDate: "27 Nov 25",
    },
];

const MOCK_HEATMAP: HeatCell[] = [
    // row Impact 5 (أعلى صف)
    { id: "i5-l1", likelihood: 1, impact: 5, count: 5, severity: "high", label: "Medium" },
    { id: "i5-l2", likelihood: 2, impact: 5, count: 10, severity: "high", label: "High" },
    { id: "i5-l3", likelihood: 3, impact: 5, count: 15, severity: "extreme", label: "Extreme" },
    { id: "i5-l4", likelihood: 4, impact: 5, count: 20, severity: "extreme", label: "Extreme" },
    { id: "i5-l5", likelihood: 5, impact: 5, count: 25, severity: "extreme", label: "Extreme" },

    // Impact 4
    { id: "i4-l1", likelihood: 1, impact: 4, count: 4, severity: "medium", label: "Medium" },
    { id: "i4-l2", likelihood: 2, impact: 4, count: 8, severity: "high", label: "High" },
    { id: "i4-l3", likelihood: 3, impact: 4, count: 12, severity: "extreme", label: "Extreme" },
    { id: "i4-l4", likelihood: 4, impact: 4, count: 16, severity: "extreme", label: "Extreme" },
    { id: "i4-l5", likelihood: 5, impact: 4, count: 20, severity: "extreme", label: "Extreme" },

    // Impact 3
    { id: "i3-l1", likelihood: 1, impact: 3, count: 3, severity: "medium", label: "Medium" },
    { id: "i3-l2", likelihood: 2, impact: 3, count: 6, severity: "medium", label: "Medium" },
    { id: "i3-l3", likelihood: 3, impact: 3, count: 9, severity: "high", label: "High" },
    { id: "i3-l4", likelihood: 4, impact: 3, count: 12, severity: "high", label: "High" },
    { id: "i3-l5", likelihood: 5, impact: 3, count: 15, severity: "extreme", label: "Extreme" },

    // Impact 2
    { id: "i2-l1", likelihood: 1, impact: 2, count: 2, severity: "low", label: "Low" },
    { id: "i2-l2", likelihood: 2, impact: 2, count: 4, severity: "medium", label: "Medium" },
    { id: "i2-l3", likelihood: 3, impact: 2, count: 6, severity: "medium", label: "Medium" },
    { id: "i2-l4", likelihood: 4, impact: 2, count: 8, severity: "high", label: "High" },
    { id: "i2-l5", likelihood: 5, impact: 2, count: 10, severity: "high", label: "High" },

    // Impact 1 (أقل صف)
    { id: "i1-l1", likelihood: 1, impact: 1, count: 1, severity: "low", label: "Low" },
    { id: "i1-l2", likelihood: 2, impact: 1, count: 2, severity: "low", label: "Low" },
    { id: "i1-l3", likelihood: 3, impact: 1, count: 3, severity: "medium", label: "Medium" },
    { id: "i1-l4", likelihood: 4, impact: 1, count: 4, severity: "medium", label: "Medium" },
    { id: "i1-l5", likelihood: 5, impact: 1, count: 5, severity: "medium", label: "Medium" },
];

export const useRiskStore = create<RiskState>((set) => ({
    risks: MOCK_RISKS,
    heatmap: MOCK_HEATMAP,
    selectedCellId: undefined,
    appetiteFilter: "all",
    setSelectedCellId: (id) => set({ selectedCellId: id }),
    setAppetiteFilter: (status) => set({ appetiteFilter: status }),
}));
