'use client';

import { Category } from '@/lib/types/ddiligence.types';
import { DueDiligenceTable } from './DueDiligenceTable';
import { Loader2 } from 'lucide-react';

interface EnvironmentProps {
  data: Category | null;
  isLoading: boolean;
  onUpdate: () => void;
}

function Environment({ data, isLoading, onUpdate }: EnvironmentProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-accent" size={32} />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">No environment data available</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-[#161616] border border-subtle rounded-md p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg">{data.title}</h3>
          <div className="text-sm text-muted-foreground">
            Progress: {data.percentage.toFixed(2)}%
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {data.topics.length} topics • {data.topics.reduce((acc, t) => acc + t.questions.length, 0)} questions
        </p>
      </div>

      <DueDiligenceTable
        data={data}
        categoryName="Environment"
        onDataUpdate={onUpdate}
      />
    </div>
  );
}

export default Environment;