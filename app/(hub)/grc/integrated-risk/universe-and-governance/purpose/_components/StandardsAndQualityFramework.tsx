import React from 'react';
import { MdInsertChart } from 'react-icons/md';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

// Define the props interface
interface StandardsAndQualityFrameworkProps {
  selectedStandards: string | null;
  selectedQAP: string | null;
  keyPerformanceIndicators: string;
  onStandardsChange: (value: string | null) => void;
  onQAPChange: (value: string | null) => void;
  onKPIsChange: (value: string) => void;
}

export default function StandardsAndQualityFramework({
  selectedStandards,
  selectedQAP,
  keyPerformanceIndicators,
  onStandardsChange,
  onQAPChange,
  onKPIsChange
}: StandardsAndQualityFrameworkProps) {

  return (
    <div className="mx-auto p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center text-[#07838F]">
            <MdInsertChart className='w-5 h-5 mr-2' />
            <CardTitle className="text-xl font-semibold">Standards & Quality Framework</CardTitle>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Professional Standards Compliance */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="standards" className="text-lg font-medium text-gray-700">
                  Professional Standards Compliance
                </Label>
                <Select
                  value={selectedStandards || ''}
                  onValueChange={(value) => onStandardsChange(value || null)}
                >
                  <SelectTrigger id="standards" className="w-full bg-white dark:bg-[#1E1E1E]">
                    <SelectValue placeholder="Select standards" />
                  </SelectTrigger >
                  <SelectContent className='bg-white dark:bg-[#1E1E1E]'>
                    <SelectItem value="IIA Global Internal Audit Standards [2025]">
                      IIA Global Internal Audit Standards [2025]
                    </SelectItem>
                    <SelectItem value="IIA Standards [Legacy IPPF]">
                      IIA Standards [Legacy IPPF]
                    </SelectItem>
                    <SelectItem value="IIA International Professional Practices Framework">
                      IIA International Professional Practices Framework
                    </SelectItem>
                    <SelectItem value="ISO 9001 Quality Management Integration">
                      ISO 9001 Quality Management Integration
                    </SelectItem>
                    <SelectItem value="COSO Internal Control Framework">
                      COSO Internal Control Framework
                    </SelectItem>
                    <SelectItem value="Custom Standards Framework">
                      Custom Standards Framework
                    </SelectItem>
                    <SelectItem value="Hybrid Multi-Framework Approach">
                      Hybrid Multi-Framework Approach
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Right Column - Quality Assurance Programme */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="qap" className="text-lg font-medium text-gray-700">
                  Quality Assurance Programme
                </Label>
                <Select
                  value={selectedQAP || ''}
                  onValueChange={(value) => onQAPChange(value || null)}
                >
                  <SelectTrigger id="qap" className="w-full">
                    <SelectValue placeholder="Select QAP" />
                  </SelectTrigger>
                  <SelectContent className='bg-white dark:bg-[#1E1E1E]'>
                    <SelectItem value="Comprehensive QAIP [Internal + External]">
                      Comprehensive QAIP [Internal + External]
                    </SelectItem>
                    <SelectItem value="Internal Assessments Only">
                      Internal Assessments Only
                    </SelectItem>
                    <SelectItem value="External Assessments Only">
                      External Assessments Only
                    </SelectItem>
                    <SelectItem value="Risk-Based Quality Assurance">
                      Risk-Based Quality Assurance
                    </SelectItem>
                    <SelectItem value="Basic Quality Reviews">
                      Basic Quality Reviews
                    </SelectItem>
                    <SelectItem value="Continuous Quality Monitoring">
                      Continuous Quality Monitoring
                    </SelectItem>
                    <SelectItem value="Peer Review Network">
                      Peer Review Network
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Key Performance Indicators Section */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="kpis" className="text-base font-medium text-gray-700">
                Key Performance Indicators
              </Label>
              <Textarea
                id="kpis"
                value={keyPerformanceIndicators}
                onChange={(e) => onKPIsChange(e.target.value)}
                placeholder="Type KPIs here..."
                className="min-h-[120px] resize-y"
                maxLength={1000}
              />
              <div className="text-xs text-gray-500 text-right">
                {keyPerformanceIndicators.length}/1000 characters
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}