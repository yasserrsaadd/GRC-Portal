'use client';

import { useState } from "react";
import ControlEffectivenessAssessment from "@/components/MitigationStrategies/ControlEffectivenessAssessment";
import MitigationStrategyLibrary from "@/components/MitigationStrategies/MitigationStrategyLibrary";
export default function MitigationStrategiesPage() {
  const [activeTab, setActiveTab] = useState('assessment');

  return (
    <div>

      <div className="w-full mb-3">
        <div className="grid grid-cols-2 gap-4 mb-3">
          <button
            onClick={() => setActiveTab('assessment')}
            className={`rounded-xl p-4 w-full text-left transition-all ${activeTab === 'assessment'
                ? 'bg-primary/10 border-primary text-primary font-medium border-l-4'
                : 'bg-transparent border-2 border-border-muted hover:bg-primary/5'
              }`}
          >
            Control Effectiveness Assessment
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`rounded-xl p-4 w-full text-left transition-all ${activeTab === 'library'
                ? 'bg-primary/10 border-primary text-primary font-medium border-l-4'
                : 'bg-transparent border-2 border-border-muted hover:bg-primary/5'
              }`}
          >
            Mitigation Strategy Library
          </button>
        </div>

        <div className="mt-5">
          {activeTab === 'assessment' ? (
            <ControlEffectivenessAssessment />
          ) : (
            <MitigationStrategyLibrary openAssessment={()=> setActiveTab('assessment')} />
          )}
        </div>
      </div>
    </div>
  )
}
