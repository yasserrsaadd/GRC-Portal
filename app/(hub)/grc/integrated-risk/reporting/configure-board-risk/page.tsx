'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, CheckCircle2, Download, Eye, FileStack, FileText, Presentation } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { MdOutlineTaskAlt } from 'react-icons/md';

const reportSections = [
  { label: 'Top 10 Risks Heatmap', checked: true },
  { label: 'Control Effectiveness', checked: true },
  { label: 'Trend Analysis', checked: true },
  { label: 'Open Action Items', checked: true },
];

export default function ConfigureBoardRiskPage() {
  const router = useRouter();
  const [reportPeriod, setReportPeriod] = useState('current');
  const [outputFormat, setOutputFormat] = useState('pdf');
  const [includeTrendComparison, setIncludeTrendComparison] = useState(true);

  const handleGenerate = () => {
    console.log('Generating report with:', {
      reportPeriod,
      outputFormat,
      includeTrendComparison,
    });
    // Add generation logic here
  };

  const handlePreview = () => {
    console.log('Previewing report');
  };

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Configure Board Risk Report
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Set up and generate comprehensive risk committee reports
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Report Period */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Report Period
            </h3>
            <RadioGroup value={reportPeriod} onValueChange={setReportPeriod}>
              <div className="space-y-3">
                <div
                  className={`flex items-start space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${reportPeriod === 'current'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30'
                      : 'border-gray-200 dark:border-gray-700 hover:border-teal-300'
                    }`}
                  onClick={() => setReportPeriod('current')}
                >
                  <RadioGroupItem value="current" id="current" className="mt-0.5" />
                  <div className="flex-1">
                    <Label
                      htmlFor="current"
                      className="font-semibold cursor-pointer text-gray-900 dark:text-white text-base"
                    >
                      Current Status (as of today)
                    </Label>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Real-time snapshot of latest data
                    </p>
                  </div>
                </div>

                <div
                  className={`flex items-start space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${reportPeriod === 'custom'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30'
                      : 'border-gray-200 dark:border-gray-700 hover:border-teal-300'
                    }`}
                  onClick={() => setReportPeriod('custom')}
                >
                  <RadioGroupItem value="custom" id="custom" className="mt-0.5" />
                  <div className="flex-1">
                    <Label
                      htmlFor="custom"
                      className="font-semibold cursor-pointer text-gray-900 dark:text-white text-base"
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

            {/* Include Trend Comparison */}
            <div className="flex items-center space-x-3 mt-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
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
          </CardContent>
        </Card>

        {/* Output Format */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Output Format
            </h3>
            <RadioGroup value={outputFormat} onValueChange={setOutputFormat}>
              <div className="grid grid-cols-3 gap-4">
                <div
                  className={`flex flex-col items-center justify-center p-6 rounded-lg border-2 cursor-pointer transition-colors ${outputFormat === 'pdf'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30'
                      : 'border-gray-200 dark:border-gray-700 hover:border-teal-300'
                    }`}
                  onClick={() => setOutputFormat('pdf')}
                >
                  <RadioGroupItem value="pdf" id="pdf" className="sr-only" />
                  <FileText className="w-10 h-10 text-teal-600 dark:text-teal-400 mb-3" />
                  <Label
                    htmlFor="pdf"
                    className="font-semibold cursor-pointer text-gray-900 dark:text-white text-base"
                  >
                    PDF
                  </Label>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 text-center">
                    Board-book
                  </p>
                </div>

                <div
                  className={`flex flex-col items-center justify-center p-6 rounded-lg border-2 cursor-pointer transition-colors ${outputFormat === 'powerpoint'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30'
                      : 'border-gray-200 dark:border-gray-700 hover:border-teal-300'
                    }`}
                  onClick={() => setOutputFormat('powerpoint')}
                >
                  <RadioGroupItem value="powerpoint" id="powerpoint" className="sr-only" />
                  <Presentation className="w-10 h-10 text-teal-600 dark:text-teal-400 mb-3" />
                  <Label
                    htmlFor="powerpoint"
                    className="font-semibold cursor-pointer text-gray-900 dark:text-white text-base"
                  >
                    PowerPoint
                  </Label>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 text-center">
                    Presentation
                  </p>
                </div>

                <div
                  className={`flex flex-col items-center justify-center p-6 rounded-lg border-2 cursor-pointer transition-colors ${outputFormat === 'both'
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/30'
                      : 'border-gray-200 dark:border-gray-700 hover:border-teal-300'
                    }`}
                  onClick={() => setOutputFormat('both')}
                >
                  <RadioGroupItem value="both" id="both" className="sr-only" />
                  <FileStack className="w-10 h-10 text-teal-600 dark:text-teal-400 mb-3" />
                  <Label
                    htmlFor="both"
                    className="font-semibold cursor-pointer text-gray-900 dark:text-white text-base"
                  >
                    Both
                  </Label>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 text-center">
                    PDF + PPTX
                  </p>
                </div>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Included Sections */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Included Sections
            </h3>
            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              {reportSections.map((section, index) => (
                <div key={index} className="flex items-center gap-2">
                  <MdOutlineTaskAlt className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {section.label}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Preview */}
        <Card className="bg-blue-50 dark:bg-blue-950/30 border-2 border-blue-200 dark:border-blue-800">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
                  Report Preview:
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  This report will include Top 10 risks heatmap, trend analysis, control effectiveness
                  summary, and open action items based on current system data.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 pb-8 border-t border-gray-200 dark:border-gray-700">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="px-6"
          >
            Cancel
          </Button>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handlePreview}
              className="border-teal-300 dark:border-teal-700 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/30 px-6"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button
              onClick={handleGenerate}
              className="bg-teal-600 hover:bg-teal-700 text-white px-6"
            >
              <Download className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
