import type { FC } from 'react';

export const PDFLoadingSpinner: FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="relative">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-accent border-t-transparent"></div>
        <div className="absolute inset-0 rounded-full h-12 w-12 border-2 border-accent/20"></div>
      </div>
      <div className="text-center space-y-1">
        <p className="text-sm font-medium color-primary">Loading PDF</p>
        <p className="text-xs color-muted">Please wait while the document loads...</p>
      </div>
    </div>
  );
};

export default PDFLoadingSpinner;