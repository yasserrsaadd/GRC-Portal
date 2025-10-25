'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { X, Download, Eye, FileText, Presentation, FileStack } from 'lucide-react';

interface ConfigureBoardRiskModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ConfigureBoardRiskModal({ open, onOpenChange }: ConfigureBoardRiskModalProps) {
  const [reportPeriod, setReportPeriod] = useState('current');
  const [outputFormat, setOutputFormat] = useState('pdf');
  const [includeTrendComparison, setIncludeTrendComparison] = useState(true);

  console.log('ConfigureBoardRiskModal - open:', open);

  React.useEffect(() => {
    console.log('Modal open state changed to:', open);
  }, [open]);

  const handleGenerate = () => {
    // Handle report generation logic here
    console.log('Generating report with:', {
      reportPeriod,
      outputFormat,
      includeTrendComparison,
    });
    onOpenChange(false);
  };

  const handlePreview = () => {
    // Handle preview logic here
    console.log('Previewing report');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] dark:bg-[#161616]" showCloseButton={false}>
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Configure Board Risk Report
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              className="h-8 w-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Report Period */}
          <div>
            <h3 className="text-base font-semibold mb-3 text-gray-900 dark:text-white">
              Report Period
            </h3>
            <RadioGroup value={reportPeriod} onValueChange={setReportPeriod}>
              <div className="space-y-3">
                <div
                  className={`flex items-start space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                    reportPeriod === 'current'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                  onClick={() => setReportPeriod('current')}
                >
                  <RadioGroupItem value="current" id="current" className="mt-0.5" />
                  <div className="flex-1">
                    <Label
                      htmlFor="current"
                      className="font-semibold cursor-pointer text-gray-900 dark:text-white"
                    >
                      Current Status (as of today)
                    </Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Real-time snapshot of latest data
                    </p>
                  </div>
                </div>

                <div
                  className={`flex items-start space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                    reportPeriod === 'custom'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                  onClick={() => setReportPeriod('custom')}
                >
                  <RadioGroupItem value="custom" id="custom" className="mt-0.5" />
                  <div className="flex-1">
                    <Label
                      htmlFor="custom"
                      className="font-semibold cursor-pointer text-gray-900 dark:text-white"
                    >
                      Custom Date Range
                    </Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Select specific period for analysis
                    </p>
                  </div>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Include Trend Comparison */}
          <div className="flex items-center space-x-3">
            <Checkbox
              id="trend-comparison"
              checked={includeTrendComparison}
              onCheckedChange={(checked) => setIncludeTrendComparison(checked as boolean)}
              className="data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
            />
            <Label
              htmlFor="trend-comparison"
              className="text-sm font-medium cursor-pointer text-gray-900 dark:text-white"
            >
              Include trend comparison with previous quarter
            </Label>
          </div>

          {/* Output Format */}
          <div>
            <h3 className="text-base font-semibold mb-3 text-gray-900 dark:text-white">
              Output Format
            </h3>
            <RadioGroup value={outputFormat} onValueChange={setOutputFormat}>
              <div className="grid grid-cols-3 gap-4">
                <div
                  className={`flex flex-col items-center justify-center p-6 rounded-lg border-2 cursor-pointer transition-colors ${
                    outputFormat === 'pdf'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                  onClick={() => setOutputFormat('pdf')}
                >
                  <RadioGroupItem value="pdf" id="pdf" className="sr-only" />
                  <FileText className="w-8 h-8 text-teal-600 dark:text-teal-400 mb-2" />
                  <Label
                    htmlFor="pdf"
                    className="font-semibold cursor-pointer text-gray-900 dark:text-white"
                  >
                    PDF
                  </Label>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Board-book
                  </p>
                </div>

                <div
                  className={`flex flex-col items-center justify-center p-6 rounded-lg border-2 cursor-pointer transition-colors ${
                    outputFormat === 'powerpoint'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                  onClick={() => setOutputFormat('powerpoint')}
                >
                  <RadioGroupItem value="powerpoint" id="powerpoint" className="sr-only" />
                  <Presentation className="w-8 h-8 text-teal-600 dark:text-teal-400 mb-2" />
                  <Label
                    htmlFor="powerpoint"
                    className="font-semibold cursor-pointer text-gray-900 dark:text-white"
                  >
                    PowerPoint
                  </Label>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    Presentation
                  </p>
                </div>

                <div
                  className={`flex flex-col items-center justify-center p-6 rounded-lg border-2 cursor-pointer transition-colors ${
                    outputFormat === 'both'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                  onClick={() => setOutputFormat('both')}
                >
                  <RadioGroupItem value="both" id="both" className="sr-only" />
                  <FileStack className="w-8 h-8 text-teal-600 dark:text-teal-400 mb-2" />
                  <Label
                    htmlFor="both"
                    className="font-semibold cursor-pointer text-gray-900 dark:text-white"
                  >
                    Both
                  </Label>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    PDF + PPTX
                  </p>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Report Preview */}
          <div className="bg-[#07838F1A] dark:bg-blue-950/30 p-4 rounded-lg dark:border-blue-800">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-semibold text-gray-900 dark:text-white">Report Preview:</span>{' '}
              This report will include Top 10 risks heatmap, trend analysis, control effectiveness
              summary, and open action items based on current system data.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="text-gray-600 dark:text-gray-400"
            >
              Cancel
            </Button>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handlePreview}
                className="border-teal-300 dark:border-teal-700 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/30"
              >
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button
                onClick={handleGenerate}
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
