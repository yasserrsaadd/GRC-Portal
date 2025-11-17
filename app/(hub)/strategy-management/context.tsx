'use client';

import { createContext, ReactNode, useContext, useState } from "react";
import type { Initiative } from '@/lib/types';

interface StrategyContextType {
  activeInitiativeId: number | null;
  setActiveInitiativeId: (id: number | null) => void;
  strategyData: Initiative[];
  data: Initiative[];
  setData: (data: Initiative[]) => void;
}

const StrategyContext = createContext<StrategyContextType | undefined>(undefined);
const MOCK_STRATEGY_DATA: Initiative[] = [
  {
    id: 1,
    name: 'Digital Transformation Initiative',
    tasks: { completed: 18, total: 24, overdue: 1 },
    objective: 'Operational Excellence',
    status: 'On Track' as const,
    progress: 75,
    budget: { allocated: 180000, total: 250000 },
    owner: { id: 1, name: "Sarah Chen" },
    dueDate: '2025-01-15',
    lastUpdated: '2 days ago'
  },
  {
    id: 2,
    name: 'Staff Training & Development Program',
    tasks: { completed: 7, total: 16, overdue: 3 },
    objective: 'Service Excellence',
    status: 'At Risk' as const,
    progress: 45,
    budget: { allocated: 180000, total: 250000 },
    owner: { id: 2, name: "Mike Johnson" },
    dueDate: '2025-01-14',
    lastUpdated: '1 week ago'
  },
  {
    id: 3,
    name: 'Compliance Framework Upgrade',
    tasks: { completed: 11, total: 12, overdue: 0 },
    objective: 'Risk Management',
    status: 'Ahead' as const,
    progress: 90,
    budget: { allocated: 180000, total: 250000 },
    owner: { id: 3, name: "Emma Wilson" },
    dueDate: '2025-01-12',
    lastUpdated: 'Yesterday'
  },
  {
    id: 4,
    name: ' Framework Upgrade Compliance',
    tasks: { completed: 32, total: 70, overdue: 8 },
    objective: 'Risk Management',
    status: 'Active' as const,
    progress: 100,
    budget: { allocated: 141086, total: 252400 },
    owner: { id: 4, name: "Faisal Ibrahim" },
    dueDate: '2025-04-23',
    lastUpdated: 'today'
  }
];

export function StrategyContextProvider({ children }: { children: ReactNode }) {
  const [activeInitiativeId, setActiveInitiativeId] = useState<number | null>(null);
  const [data, setData] = useState<Initiative[]>(MOCK_STRATEGY_DATA);

  return (
    <StrategyContext.Provider value={{
      activeInitiativeId,
      setActiveInitiativeId,
      strategyData: MOCK_STRATEGY_DATA,
      data,
      setData
    }}>
      {children}
    </StrategyContext.Provider>
  )
}

export const useStrategyContext = () => {
  const context = useContext(StrategyContext);
  if (!context) {
    throw new Error('useStrategyContext must be used within StrategyContextProvider');
  }
  return context;
};