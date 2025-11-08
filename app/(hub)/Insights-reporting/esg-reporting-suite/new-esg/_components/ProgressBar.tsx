import { Progress } from "@/components/ui/progress";

export default function ProgressBar({percentComplete}: {percentComplete: number}) {
  return (
    <div className="w-full mx-auto">
      <div className="flex justify-between mb-2 text-text">
        <h4 className="text-lg font-semibold">Overall Progress</h4>
        <div className="px-2 flex gap-2 items-center text-sm font-medium">
          <span>
            12/15
          </span>
          <span>Sections Complete</span>
        </div>
      </div>
      <Progress
        className="h-3 rounded bg-bg-gray"
        value={percentComplete}
      />
    </div>
  );
}
