'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface DiffLine {
  lineNumber: string;
  content: string;
  type: 'header' | 'added' | 'removed' | 'context' | 'comment';
}

const diffLines: DiffLine[] = [
  { lineNumber: '4', content: "import style from './Button.module.scss';", type: 'removed' },
  { lineNumber: '5', content: "import { Icon, Icons } from './Icon';", type: 'removed' },
  { lineNumber: '', content: '', type: 'header' },
  { lineNumber: '7', content: 'interface Props extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {', type: 'added' },
  { lineNumber: '8', content: '  className?: string;', type: 'added' },
  { lineNumber: '9', content: '  icon?: Icons;', type: 'added' },
  { lineNumber: '10', content: '  secondary?: boolean;', type: 'added' },
  { lineNumber: '11', content: "  size?: 'large' | 'medium' | 'small';", type: 'added' },
  { lineNumber: '12', content: '}', type: 'added' },
  { lineNumber: '', content: '', type: 'header' },
  { lineNumber: '14', content: 'export const Button: React.FC<Props> = ({', type: 'context' },
  { lineNumber: '15', content: '  children,', type: 'context' },
  { lineNumber: '16', content: '  className,', type: 'context' },
  { lineNumber: '17', content: '  icon,', type: 'context' },
  { lineNumber: '18', content: '  type = "button",', type: 'context' },
  { lineNumber: '19', content: '  ...props', type: 'context' },
  { lineNumber: '20', content: '}) => {', type: 'context' },
  { lineNumber: '21', content: '  const buttonClass = cx(className, style.button, {', type: 'context' },
  { lineNumber: '22', content: '    [style.secondary]: !!secondary,', type: 'context' },
  { lineNumber: '23', content: "    [style.sizeLarge]: size === 'large',", type: 'context' },
  { lineNumber: '24', content: "    [style.sizeSmall]: size === 'small',", type: 'context' },
  { lineNumber: '25', content: '  });', type: 'context' },
];

export function PolicyReviews() {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">Viewed</h3>
        <div className="flex items-center gap-2">
          <Button className="bg-amber-400 hover:bg-amber-500 text-white px-4 py-2 text-sm rounded-md">
            Request Change
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 text-sm rounded-md">
            Approve
          </Button>
        </div>
      </div>

      {/* Diff Viewer */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 text-sm font-medium text-gray-600">
          Button.module.tsx
        </div>
        <div className="max-h-64 overflow-y-auto divide-y divide-gray-100">
          {diffLines.map((line, index) => {
            if (line.type === 'header') {
              return <div key={index} className="h-2 bg-white" />;
            }

            const backgroundClass =
              line.type === 'added'
                ? 'bg-green-50'
                : line.type === 'removed'
                ? 'bg-red-50'
                : 'bg-white';

            return (
              <div
                key={`${line.lineNumber}-${index}`}
                className={`grid grid-cols-[52px_1fr] px-4 py-2 text-xs font-mono text-gray-700 ${backgroundClass}`}
              >
                <div className="text-right text-gray-400 pr-3">{line.lineNumber}</div>
                <pre className="whitespace-pre-wrap leading-relaxed">{line.content}</pre>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reviewer Comment */}
      <div className="border border-gray-200 rounded-lg p-3 bg-white flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-emerald-500 text-white text-sm font-semibold flex items-center justify-center">
          IH
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-900">Islam Hany</span>
            <Badge className="bg-emerald-100 text-emerald-600 hover:bg-emerald-100 text-xs">Reviewer</Badge>
          </div>
          <p className="text-xs text-gray-600 mt-1">
            Styling updates look great. Please double-check the icon import path before merging.
          </p>
        </div>
      </div>
    </div>
  );
}
