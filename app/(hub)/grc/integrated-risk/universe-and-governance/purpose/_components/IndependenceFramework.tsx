
import React from 'react';
import { RiScales3Line } from 'react-icons/ri';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Define the props interface
interface IndependenceFrameworkProps {
  independencePolicy: string | null;
  conflictRegister: boolean;
  externalRelationships: boolean;
  coolingOffPeriod: boolean;
  onIndependencePolicyChange: (value: string | null) => void;
  onConflictRegisterChange: (value: boolean) => void;
  onExternalRelationshipsChange: (value: boolean) => void;
  onCoolingOffPeriodChange: (value: boolean) => void;
  independence_status: string | null;
  onindependence_statusChange: (value: string | null) => void;
  onnext_independence_review_atChange: (value: string) => void;
  next_independence_review_at: string;
  onlast_independence_review_atChange: (value: string) => void;
  last_independence_review_at: string;
}

export default function IndependenceFramework({
  independencePolicy,
  conflictRegister,
  externalRelationships,
  coolingOffPeriod,
  onIndependencePolicyChange,
  onConflictRegisterChange,
  onExternalRelationshipsChange,
  onCoolingOffPeriodChange,
  independence_status,
  onindependence_statusChange,
  onnext_independence_review_atChange,
  next_independence_review_at,
  onlast_independence_review_atChange,
  last_independence_review_at
}: IndependenceFrameworkProps) {

  const handleCheckboxChange = (itemKey: string) => {
    switch (itemKey) {
      case 'conflict':
        onConflictRegisterChange(!conflictRegister);
        break;
      case 'external':
        onExternalRelationshipsChange(!externalRelationships);
        break;
      case 'cooling':
        onCoolingOffPeriodChange(!coolingOffPeriod);
        break;
      default:
        break;
    }
  };

  return (
    <div className="mx-auto p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center text-[#07838F]">
            <RiScales3Line className='w-5 h-5 mr-2' />
            <CardTitle className="text-xl font-semibold">Independence Framework</CardTitle>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Policy and Status Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Independence Policy */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="independence-policy" className="text-sm font-medium text-gray-700">
                  Independence Policy
                </Label>
                <Select
                  value={independencePolicy || ''}
                  onValueChange={(value) => onIndependencePolicyChange(value || null)}
                >
                  <SelectTrigger id="independence-policy" className="w-full">
                    <SelectValue placeholder="Pick status" />
                  </SelectTrigger>
                  <SelectContent className='bg-white dark:bg-[#1E1E1E]'>
                    <SelectItem value="Annual">Annual</SelectItem>
                    <SelectItem value="Quarterly">Quarterly</SelectItem>
                    <SelectItem value="Ongoing">Ongoing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="last-review" className="text-sm font-medium text-gray-700">
                  Next review
                </Label>
                <Input 
                  id="last-review"
                  type="date"
                  value={last_independence_review_at}
                  onChange={(e) => onlast_independence_review_atChange(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>

            {/* Right Column - Current Independence Status */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="independence-status" className="text-sm font-medium text-gray-700">
                  Current Independence Status
                </Label>
                <Select
                  value={independence_status || ''}
                  onValueChange={(value) => onindependence_statusChange(value || null)}
                >
                  <SelectTrigger id="independence-status" className="w-full">
                    <SelectValue placeholder="Pick status" />
                  </SelectTrigger>
                  <SelectContent className='bg-white dark:bg-[#1E1E1E]'>
                    <SelectItem value="Clear">Clear</SelectItem>
                    <SelectItem value="Impaired">Impaired</SelectItem>
                    <SelectItem value="Minor Issues">Minor Issues</SelectItem>
                    <SelectItem value="Significant Issues">Significant Issues</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="next-review" className="text-sm font-medium text-gray-700">
                  Last review
                </Label>
                <Input 
                  id="next-review"
                  type="date"
                  value={next_independence_review_at}
                  onChange={(e) => onnext_independence_review_atChange(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Independence Safeguards Section */}
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-base font-medium text-gray-700">Independence Safeguards</h3>
              <p className="text-xs text-gray-500">Prohibition from operational responsibilities</p>
            </div>

            <div className="space-y-4">
              {/* Conflict of interest - CHECKBOX */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="conflict"
                  checked={conflictRegister}
                  onCheckedChange={() => handleCheckboxChange('conflict')}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label 
                    htmlFor="conflict"
                    className="text-sm font-normal text-gray-600 cursor-pointer"
                  >
                    Conflict of interest register maintained
                  </Label>
                </div>
              </div>

              {/* External relationship - CHECKBOX */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="external"
                  checked={externalRelationships}
                  onCheckedChange={() => handleCheckboxChange('external')}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label 
                    htmlFor="external"
                    className="text-sm font-normal text-gray-600 cursor-pointer"
                  >
                    External relationship disclosures
                  </Label>
                </div>
              </div>

              {/* Cooling-off period - CHECKBOX */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="cooling"
                  checked={coolingOffPeriod}
                  onCheckedChange={() => handleCheckboxChange('cooling')}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label 
                    htmlFor="cooling"
                    className="text-sm font-normal text-gray-600 cursor-pointer"
                  >
                    Cooling-off period for new hires from operations
                  </Label>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}