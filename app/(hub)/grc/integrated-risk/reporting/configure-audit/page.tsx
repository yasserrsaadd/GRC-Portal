'use client';

import { ArrowLeft, CheckCircle2, Download, Eye, FileText } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { BiFile } from 'react-icons/bi';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const auditEngagements = [
  {
    id: '1',
    name: 'Q4 2024 Procurement Audit',
    date: '2024-12-15',
    status: 'Final',
    details: {
      critical: 2,
      high: 5,
      medium: 8,
      low: 3,
    }
  },
  {
    id: '2',
    name: 'IT Security Assessment',
    date: '2024-11-20',
    status: 'Draft',
    details: {
      critical: 1,
      high: 3,
      medium: 5,
      low: 3,
    }
  },
  {
    id: '3',
    name: 'Payroll Controls Review',
    date: '2024-10-05',
    status: 'In Progress',
    details: {
      critical: 0,
      high: 2,
      medium: 5,
      low: 3,
    }
  },
];

const reportSections = [
  { label: 'Executive Summary', checked: true },
  { label: 'Scope & Methodology', checked: true },
  { label: 'Detailed Findings', checked: true },
  { label: 'Control Test Results', checked: true },
  { label: 'Management Responses', checked: true },
  { label: 'Action Item Tracker', checked: true },
  { label: 'Risk Ratings', checked: true },
  { label: 'Appendices', checked: true },
];

export default function ConfigureInternalAuditPage() {
  const router = useRouter();
  const [selectedEngagement, setSelectedEngagement] = useState('1');
  const [outputFormat, setOutputFormat] = useState('pdf-final');
  const [searchQuery, setSearchQuery] = useState('');
  const [reportStatus, setReportStatus] = useState('draft');

  const handleGenerate = () => {
    console.log('Generating Internal Audit Report with:', {
      selectedEngagement,
      outputFormat,
      reportStatus,
    });
    // Add generation logic here
  };

  const handlePreview = () => {
    console.log('Previewing Internal Audit Report');
    // Add preview logic here
  };

  const filteredEngagements = auditEngagements.filter(engagement =>
    engagement.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedAudit = auditEngagements.find(a => a.id === selectedEngagement);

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
              Internal Audit Report
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Configure and generate audit engagement reports
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Select Audit Engagement */}
          <div className="pt-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
              Select Audit Engagement
            </h3>

            {/* Search */}
            <div className="mb-4">
              <Input
                placeholder="Search engagements..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>

            <RadioGroup value={selectedEngagement} onValueChange={setSelectedEngagement}>
              <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {filteredEngagements.map((engagement) => (
                  <div
                    key={engagement.id}
                    className={`flex items-start space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${selectedEngagement === engagement.id
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/30'
                      : 'border-gray-200 dark:border-gray-700 hover:border-orange-300'
                      }`}
                    onClick={() => setSelectedEngagement(engagement.id)}
                  >
                    <RadioGroupItem value={engagement.id} id={engagement.id} className="mt-0.5" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <BiFile className="text-xl text-orange-600 dark:text-orange-400" />
                          <Label
                            htmlFor={engagement.id}
                            className="font-semibold cursor-pointer text-gray-900 dark:text-white"
                          >
                            {engagement.name}
                          </Label>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full font-medium ${engagement.status === 'Final'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : engagement.status === 'Draft'
                            ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                          }`}>
                          {engagement.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Audit Date: {engagement.date}</span>
                        <span>•</span>
                        <span>Critical: <span className="font-semibold text-red-600">{engagement.details.critical}</span></span>
                        <span>•</span>
                        <span>High: <span className="font-semibold text-orange-600">{engagement.details.high}</span></span>
                        <span>•</span>
                        <span>Medium: <span className="font-semibold text-yellow-600">{engagement.details.medium}</span></span>
                        <span>•</span>
                        <span>Low: <span className="font-semibold text-green-600">{engagement.details.low}</span></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

        {/* Report Sections */}
        <div className="pt-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
            Report Sections (Auto-Populated)
          </h3>
          <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
            {reportSections.map((section, index) => (
              <div key={index} className="flex items-center border-2 border-[#E8E7EA] p-2 rounded-lg gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#E69F00] dark:text-orange-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {section.label}
                </span>
              </div>
            ))}
          </div>
        </div>


        {/* Output Format & Report Status */}
        <div className="space-y-4">
          {/* Output Format */}

            <div className="pt-6 w-full">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                Output Format
              </h3>
              <RadioGroup value={outputFormat} onValueChange={setOutputFormat}>
                <div className="flex w-full justify-between gap-4">
                  <div
                    className={`flex w-full items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${outputFormat === 'pdf-final'
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/30'
                      : 'border-gray-200 dark:border-gray-700 hover:border-orange-300'
                      }`}
                    onClick={() => setOutputFormat('pdf-final')}
                  >
                    <RadioGroupItem value="pdf-final" id="pdf-final" />
                    <FileText className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    <div className="flex-1">
                      <Label
                        htmlFor="pdf-final"
                        className="font-semibold cursor-pointer text-gray-900 dark:text-white block"
                      >
                        PDF (Final Report)
                      </Label>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        For official issuance
                      </p>
                    </div>
                  </div>

                  <div
                    className={`flex w-full items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${outputFormat === 'pdf-draft'
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/30'
                      : 'border-gray-200 dark:border-gray-700 hover:border-orange-300'
                      }`}
                    onClick={() => setOutputFormat('pdf-draft')}
                  >
                    <RadioGroupItem value="pdf-draft" id="pdf-draft" />
                    <FileText className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    <div className="flex-1">
                      <Label
                        htmlFor="pdf-draft"
                        className="font-semibold cursor-pointer text-gray-900 dark:text-white block"
                      >
                        PDF (Draft Report)
                      </Label>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        For internal review
                      </p>
                    </div>
                  </div>
                </div>
              </RadioGroup>
            </div>


          {/* Report Status */}
            <div className="pt-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                Report Status
              </h3>
              <Select value={reportStatus} onValueChange={setReportStatus}>
                <SelectTrigger className="w-full border-[#E8E7EA]">
                  <SelectValue placeholder="Select report status" />
                </SelectTrigger>
                <SelectContent className="border-[#E8E7EA] bg-white dark:bg-gray-900">
                  <SelectItem value="draft">Draft - Work in progress</SelectItem>
                  <SelectItem value="review">Under Review</SelectItem>
                  <SelectItem value="final">Final - Approved</SelectItem>
                </SelectContent>
              </Select>
            </div>
        </div>

        {/* Ready to Generate */}
        {selectedAudit && (
          <Card className="bg-[#07838F1A] dark:bg-teal-950/30 border-none">
            <CardContent>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600 dark:text-teal-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
                    Ready to Generate:
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    This engagement has <span className="font-bold">{selectedAudit.details.critical + selectedAudit.details.high + selectedAudit.details.medium + selectedAudit.details.low} findings</span> documented and is ready for report generation.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 pb-8">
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
              className="border-orange-300 dark:border-orange-700 text-orange-700 dark:text-orange-300 hover:bg-orange-50 dark:hover:bg-orange-950/30 px-6"
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button
              onClick={handleGenerate}
              className="bg-orange-600 hover:bg-orange-700 text-white px-6"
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
