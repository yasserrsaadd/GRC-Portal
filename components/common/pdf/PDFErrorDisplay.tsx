import type { FC } from "react";
import { LuRefreshCw } from "react-icons/lu";
import { TbAlertTriangle } from "react-icons/tb";

interface PDFErrorDisplayProps {
  error: Error;
  onRetry?: () => void;
}

export const PDFErrorDisplay: FC<PDFErrorDisplayProps> = ({ error, onRetry }) => {
  const getMessage = (e: Error): string => {
    const m = e.message.toLowerCase();
    if (m.includes('404')) return 'PDF file not found. Please check the URL or path.';
    if (m.includes('network')) return 'Network error. Check your connection and try again.';
    if (m.includes('password')) return 'This PDF is password protected and cannot be displayed.';
    if (m.includes('corrupt')) return 'The PDF file appears to be corrupted or invalid.';
    return 'Failed to load PDF. Please try again or contact support.';
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4 bg-section border border-default rounded-lg">
      <span className="text-error">
        <TbAlertTriangle size={24} />
      </span>
      <div className="text-center space-y-2 max-w-md">
        <h3 className="text-lg font-semibold color-error">Unable to Load PDF</h3>
        <p className="text-sm color-muted">{getMessage(error)}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium bg-accent color-on-accent border border-accent rounded-md hover:bg-accent-hover transition-colors focus:outline-none ring-focus"
        >
          <LuRefreshCw />
          <span>Try Again</span>
        </button>
      )}
      <details className="mt-4">
        <summary className="text-xs color-muted cursor-pointer hover:color-secondery">Technical Details</summary>
        <pre className="mt-2 text-xs color-muted bg-inset p-2 rounded border font-mono whitespace-pre-wrap">
          {error.name}: {error.message}
        </pre>
      </details>
    </div>
  );
};

export default PDFErrorDisplay;