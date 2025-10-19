import { useEffect, useState } from 'react';

interface ProgressBarProps {
  completed: number;
  total: number;
}

function ProgressBar({ completed, total }: ProgressBarProps) {
  const [animatedWidth, setAnimatedWidth] = useState(0);
  const percentage = (completed / total) * 100;

  useEffect(() => {
    // Animate the progress bar
    const timer = setTimeout(() => {
      setAnimatedWidth(percentage);
    }, 100);

    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="w-full my-10">
      <div className="space-y-2">
        {/* Progress Text */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-secondery">
            Progress: {completed} of {total} standards completed
          </h3>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="h-3 bg-[#E5E7EB] dark:bg-[#1F2937] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#359A9B] to-[#2d7e7f] transition-all duration-1000 ease-out relative overflow-hidden rounded-full"
              style={{ width: `${animatedWidth}%` }}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
            </div>
          </div>

          {/* Percentage Label */}
          <div className="mt-2 text-right">
            <span className="text-xs font-medium text-secondery">{percentage.toFixed(1)}%</span>
          </div>
        </div>

        {/* Status Message */}
        {percentage < 100 ? (
          <p className="text-sm text-muted text-center">
            Keep going! {total - completed} standards remaining
          </p>
        ) : (
          <div className="flex items-center justify-center gap-2 text-sm text-[#16A34A] font-medium">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            All standards completed!
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}

export default ProgressBar;
