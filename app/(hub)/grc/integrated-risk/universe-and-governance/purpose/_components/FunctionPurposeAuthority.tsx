

import React from 'react';
import { PiTargetBold } from 'react-icons/pi';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { AIRecommendations } from '@/public/assets/ImageSVG';

// Define the props interface
interface FunctionPurposeAuthorityProps {
  reportingRelationship: string | null;
  administrativeReporting: string | null;
  purposeStatement: string;
  onReportingRelationshipChange: (value: string | null) => void;
  onAdministrativeReportingChange: (value: string | null) => void;
  onPurposeStatementChange: (value: string) => void;
}

export default function FunctionPurposeAuthority({
  reportingRelationship,
  administrativeReporting,
  purposeStatement,
  onReportingRelationshipChange,
  onAdministrativeReportingChange,
  onPurposeStatementChange
}: FunctionPurposeAuthorityProps) {

  return (
    <>
      <div className="mx-auto p-6">
        {/* Main Content */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-lg border border-gray-200 p-6">
          <div className="flex items-center mb-6 text-[#07838F]">
            <div className="flex items-center justify-center rounded mr-2">
              <PiTargetBold className='w-5 h-5' />
            </div>
            <h1 className="text-xl font-semibold">Function Purpose & Authority</h1>
          </div>
          
          {/* Internal Audit Purpose Statement */}
          <div className="mb-8">
            <Label htmlFor="purpose-statement" className="text-sm font-medium text-gray-700 mb-4">
              Internal Audit Purpose Statement
            </Label>
            
            <Textarea
              id="purpose-statement"
              value={purposeStatement}
              onChange={(e) => onPurposeStatementChange(e.target.value)}
              placeholder="Type something..."
              className="min-h-[100px] resize-y"
              maxLength={500}
            />
            
            <div className="text-xs text-gray-500 mt-1 text-right">
              {purposeStatement.length}/500
            </div>
          </div>

          {/* Requirements Notice */}
          <div className="mt-5 mb-5 bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] text-white border border-teal-200 rounded-md p-3">
            <div className="flex items-center text-white gap-2">
              <AIRecommendations />
              <p className="text-sm">
                <span className="font-medium">Include:</span> independence, objectivity, value-add focus, and sector-specific requirements.
              </p>
            </div>
          </div>

          {/* Reporting Structure */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Reporting Relationship */}
            <div className="space-y-2">
              <Label htmlFor="reporting-relationship" className="text-sm font-medium text-gray-700">
                Reporting Relationship
              </Label>
              <Select
                value={reportingRelationship || ''}
                onValueChange={(value) => onReportingRelationshipChange(value || null)}
              >
                <SelectTrigger id="reporting-relationship" className="w-full bg-white dark:bg-[#1E1E1E] border-gray-300">
                  <SelectValue placeholder="Pick status" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-[#1E1E1E]">
                  <SelectItem value="Audit Committee">Audit Committee</SelectItem>
                  <SelectItem value="Board">Board</SelectItem>
                  <SelectItem value="CEO">CEO</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Administrative Reporting */}
            <div className="space-y-2">
              <Label htmlFor="administrative-reporting" className="text-sm font-medium text-gray-700">
                Administrative Reporting
              </Label>
              <Select
                value={administrativeReporting || ''}
                onValueChange={(value) => onAdministrativeReportingChange(value || null)}
              >
                <SelectTrigger id="administrative-reporting" className="w-full bg-white dark:bg-[#1E1E1E] border-gray-300">
                  <SelectValue placeholder="Pick status" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-[#1E1E1E]">
                  <SelectItem value="CEO">CEO</SelectItem>
                  <SelectItem value="CFO">CFO</SelectItem>
                  <SelectItem value="CRO">CRO</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}