'use client';
import * as React from 'react';

function InsightsProgress({
  title,
  info,
  topic,
  progress,
  color,
}: {
  title: string;
  info: string;
  topic: string;
  progress: number;
  color: string;
}) {
  const [progressCount, setProgressCount] = React.useState(0);

  React.useEffect(() => {
    const timer = setTimeout(() => setProgressCount(progress), 500);
    return () => clearTimeout(timer);
  }, [progress]);

  return (
    <div className="bg-white rounded-md p-4 border-subtle border dark:bg-[#161616]">
      <div className="mb-2">
        <div className="flex gap-2 items-center">
          <span style={{ backgroundColor: color }} className="w-4 h-4 block rounded-full"></span>
          <h4 className="text-2xl">{title}</h4>
        </div>
        <p className="pl-6 font-light text-[18px] text-start">{info}</p>
      </div>

      <div className="flex justify-between items-center mb-2">
        <span>Confidence: {progressCount}%</span>
        <span>{topic}</span>
      </div>

      <div className="w-full h-3 bg-[#E9ECEF] rounded-full overflow-hidden">
        <div
          className="h-full transition-all duration-700 rounded-full"
          style={{
            width: `${progressCount}%`,
            backgroundColor: color,
          }}
        ></div>
      </div>
    </div>
  );
}

export default InsightsProgress;
