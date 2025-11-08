import type { Plan } from '@/lib/types/auditplanning.types';
import { create } from 'zustand';



interface PlanningState {
  currentPlan: Plan | null;
    setCurrentPlan: (plan: Plan) => void;
    isPlanNull: boolean;
    setIsPlanNull: () => void;
}


const usePlanningStore = create<PlanningState>((set) => ({
currentPlan: null,
setCurrentPlan: (plan: Plan) => set({ currentPlan: plan }),
isPlanNull: false,
setIsPlanNull: function () {
    set({ isPlanNull: true });
},
}));

export default usePlanningStore;
