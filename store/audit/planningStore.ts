import { Plan } from '@/lib/types/auditplanning.types';
import { create } from 'zustand';



interface PlanningState {
  currentPlan: Plan | null;
    setCurrentPlan: (plan: Plan) => void;
}


const usePlanningStore = create<PlanningState>((set) => ({
currentPlan: null,
setCurrentPlan: (plan: Plan) => set({ currentPlan: plan }),
}));

export default usePlanningStore;
