import { create } from 'zustand';
import type { Plan } from '@/lib/types/auditplanning.types';



interface PlanningState {
  currentPlan: Plan | null;
    setCurrentPlan: (plan: Plan) => void;
}


const usePlanningStore = create<PlanningState>((set) => ({
currentPlan: null,
setCurrentPlan: (plan: Plan) => set({ currentPlan: plan }),
}));

export default usePlanningStore;
