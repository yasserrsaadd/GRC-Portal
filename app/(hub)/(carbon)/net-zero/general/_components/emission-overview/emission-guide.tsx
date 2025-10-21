import { DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FaCheck } from 'react-icons/fa';

export default function CarbonSystemUserGuide() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 dark:bg-[#282828] dark:text-gray-300 overflow-auto md:max-h-[500px] max-h-[300px]">
      {/* Monitor Data Section */}
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold">Carbon System User Guide</h1>
          <div className="border-b border-gray-200 dark:border-gray-700 pt-2"></div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Monitor Data from the Dashboard</h3>
          <p className="text-sm text-muted-foreground">
            Navigation: Emissions Calculation &gt; Emissions Overview
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-base sm:text-md font-semibold">
            This view provides a quick overview of:
          </h4>
          <ul className="list-disc pl-5 space-y-1.5">
            <li className="text-sm sm:text-base">Scope 1, 2, and 3 emissions</li>
            <li className="text-sm sm:text-base">Monthly comparison (bar chart)</li>
            <li className="text-sm sm:text-base">CO₂e emissions to date</li>
            <li className="text-sm sm:text-base">Emissions trends over time</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-base sm:text-md font-semibold">You can hover for:</h4>
          <ul className="list-disc pl-5 space-y-1.5 mb-4">
            <li className="text-sm sm:text-base">Detailed values</li>
            <li className="text-sm sm:text-base">Source factor</li>
            <li className="text-sm sm:text-base">% change from previous month</li>
          </ul>
        </div>
      </div>

      {/* Optional Tip Banner */}
      <div className="mt-8 shadow-lg rounded-lg flex flex-col sm:flex-row items-start sm:items-center p-4 gap-3 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
        <div className="bg-[#07848f33] p-2 rounded-full flex-shrink-0">
          <FaCheck className="text-[#07838F] text-lg" />
        </div>
        <p className="text-sm sm:text-base text-gray-800 dark:text-gray-200">
          Hover over data points for granular insights during stakeholder reviews!
        </p>
      </div>
    </div>
  );
}
