
"use client";

import { create } from "zustand";

export interface IroAssessmentState {
    likelihood: number;
    impact: number;
    controls: number;
    setLikelihood: (value: number) => void;
    setImpact: (value: number) => void;
    setControls: (value: number) => void;
}

export const useIroAssessmentStore = create<IroAssessmentState>()((set) => ({
    likelihood: 3,
    impact: 3,
    controls: 2,
    setLikelihood: (likelihood) => set({ likelihood }),
    setImpact: (impact) => set({ impact }),
    setControls: (controls) => set({ controls }),
}));
