import { Progress } from '@/components/ui/progress';
import {Stars} from "@/public/assets/icons"

export interface FrameworkCard {
  id: string;
  name: string;
  abbreviation: string;
  description: string;
  coverage: number;
  requirements: string;
  color?: string;
}

export interface SmartFrameworkProps {
  frameworks: FrameworkCard[];
}

export const SmartFramework: React.FC<SmartFrameworkProps> = ({
  frameworks,
}) => {

  return (
    <div
      className='rounded-3xl bg-accent border border-primary p-4 shadow-sm'
    >
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2">
          <Stars />
          <h2 className="text-2xl font-bold text-text">Smart Framework Coverage</h2>
        </div>
        <p className="text-lg text-muted-foreground">Your data automatically populates multiple frameworks with validated mappings</p>
      </div>

      {/* Framework Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {frameworks.map((framework) => (
          <div
            key={framework.id}
            className="group relative overflow-hidden rounded-2xl border border-primary bg-background p-6 shadow-sm transition-all duration-300 hover:shadow-md"
          >
            {/* Card Content */}
            <div className="relative z-10">
              {/* Header with abbreviation and percentage */}
              <div className="mb-4 flex items-start justify-between">
                <h3 className="text-xl font-bold text-text">
                  {framework.abbreviation}
                </h3>
                <span
                  className='text-2xl text-primary font-bold'
                >
                  {framework.coverage}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <Progress
                  value={framework.coverage}
                  className="h-2 bg-bg-gray [&>[data-slot=progress-indicator]]:transition-all [&>[data-slot=progress-indicator]]:duration-500"
                />
              </div>

              {/* Description and Requirements */}
              <div className="space-y-1">
                <p className="text-sm font-medium text-text">
                  {framework.description}
                </p>
                <p className="text-xs text-muted-foreground">{framework.requirements}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SmartFramework;
