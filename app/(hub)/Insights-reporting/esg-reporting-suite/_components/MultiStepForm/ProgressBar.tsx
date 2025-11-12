import type { ProgressBarProps } from "@/lib/types";
import { Progress } from "@/components/ui/progress";

export function ProgressBar({ completed, total }: ProgressBarProps) {
  const progressPercentage = (completed / total) * 100;

  return (
    <div className="w-full flex items-center mx-auto">
        <Progress
          className="h-3 rounded bg-bg-gray"
          value={progressPercentage}
        />
      <div className="px-2 flex gap-2 items-center text-sm font-medium text-[#939393]">
        <span>
          {completed}/{total}
        </span>
        <span>Steps</span>
      </div>
    </div>
  );
}
