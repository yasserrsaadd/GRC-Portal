'use client';
import * as React from 'react';
import { Progress } from '@/components/ui/progress';

function ProgressBar() {
  const [progress, setProgress] = React.useState(2);
  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(20), 500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
    <div className='flex justify-between items-center mb-2'>
      <p>Completion Progress</p>
      <p>{progress}%</p>
    </div>
      <Progress
        value={progress}
        className="w-full h-3 bg-bg-4 [&_[data-slot=progress-indicator]]:bg-success"
      />
    </>
  );
}

export default ProgressBar;
