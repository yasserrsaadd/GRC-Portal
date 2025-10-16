import React from 'react';
import { Check } from 'lucide-react';

export default function CardsAndButtons() {
  
  return (
    <div className="mx-auto p-6">
      {/* Timeline Container */}
      <div className="flex gap-3">
        {/* Charter Status - Completed */}
        <div className="flex-1 bg-[#F7F9FB] p-6 border-l-4 rounded-l-lg border-[#07838f] flex flex-col items-center justify-center">
          <div className="w-8 h-8 bg-[#08B12D] rounded-sm flex items-center justify-center mb-3">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div className="text-center">
            <div className="text-sm font-medium text-[#525252] mb-1">Charter Status</div>
          </div>
        </div>

        {/* Q1 2025 - Active */}
        <div className="flex-1 bg-[#F7F9FB] p-6 border-l-4 rounded-l-lg border-[#07838f] flex flex-col items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold text-[#07838F] mb-1">Q1 2025</div>
            <div className="text-xs text-[#412929]">Independence Review</div>
          </div>
        </div>

        {/* GIAS 2025 - Pending */}
        <div className="flex-1 bg-[#F7F9FB] p-6 border-l-4 rounded-l-lg border-[#07838f] flex flex-col items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold text-[#07838F] mb-1">GIAS 2025</div>
            <div className="text-xs text-[#525252]">Standards Framework</div>
          </div>
        </div>

        {/* Dec 2025 - Future */}
        <div className="flex-1 bg-[#F7F9FB] p-6 border-l-4 rounded-l-lg border-[#07838f] flex flex-col items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold text-[#07838F] mb-1">Dec 2025</div>
            <div className="text-xs text-[#525252]">Next Charter Review</div>
          </div>
        </div>
      </div>
    </div>
  );
}