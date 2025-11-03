import React from 'react';

export function ReportingHeader() {
  const lastGenerated = new Date().toLocaleString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <div className="flex justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold text-[#010D0E] dark:text-white mb-1">
          Reporting & Analytics
        </h1>
        <p className="font-semibold text-[#52525299] dark:text-gray-400">
          Generate auto-populated reports and export critical insights
        </p>
      </div>
        <div className="text-[#010D0E] dark:text-gray-400 px-3 py-2 border border-[#055091] dark:border-gray-700 rounded-md">
          Last Generated <br />
          <span className="text-[#055091] font-medium">
            Today, {lastGenerated}
          </span>
        </div>
    </div>
  );
}
