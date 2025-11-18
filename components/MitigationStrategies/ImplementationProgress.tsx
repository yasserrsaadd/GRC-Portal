import React from "react";
import { IoShieldOutline } from "react-icons/io5";

interface ImplementationProgressProps {
  implementationProgress: number;
  implementationStartDate: string;
  implementationEndDate: string;
  setImplementationField: (field: string, value: string | number) => void;
}

const ImplementationProgress: React.FC<ImplementationProgressProps> = ({
  implementationProgress,
  implementationStartDate,
  implementationEndDate,
  setImplementationField,
}) => {
  return (
    <div className="border-2 border-border-strong rounded-lg p-5">
      <h3 className="flex items-center gap-2 mb-4"> <IoShieldOutline className="text-primary" /> Implementation Progress</h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm">Adjust progress using the donut chart:</span>
          <span className="text-2xl font-bold">{implementationProgress}%</span>
        </div>

        <div className="flex items-center justify-center py-6">
          <div className="relative w-48 h-48">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#ccc"
                strokeWidth="12"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                strokeDasharray={`${implementationProgress * 2.513} ${251.3 - implementationProgress * 2.513}`}
                strokeLinecap="round"
                className="transition-all duration-300 bg-primary text-primary"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-4xl font-bold">{implementationProgress}%</div>
              <div className="text-xs mt-1">Complete</div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium ">
            Adjust Progress:
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={implementationProgress}
            onChange={(e) => setImplementationField("implementationProgress", Number(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-bg-4"
          />
          <div className="flex justify-between text-xs">
            <span>0% - Not Started</span>
            <span>50% - In Progress</span>
            <span>100% - Complete</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Implementation Date</label>
            <input
              type="date"
              value={implementationStartDate}
              onChange={(e) => setImplementationField("implementationStartDate", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Target Completion</label>
            <input
              type="date"
              value={implementationEndDate}
              onChange={(e) => setImplementationField("implementationEndDate", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ImplementationProgress