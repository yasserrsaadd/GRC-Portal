

import React, { useEffect, useState } from 'react';
import { FaKey } from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

// Define the props interface
interface AuthorityAndAccessRightsProps {
  accessConsultants: boolean;
  accessRecords: boolean;
  accessSystem: boolean;
  accessMeeting: boolean;
  accessPatientData: boolean;
  specialConsiderations: string;
  onAccessConsultantsChange: (value: boolean) => void;
  onAccessRecordsChange: (value: boolean) => void;
  onAccessSystemChange: (value: boolean) => void;
  onAccessMeetingChange: (value: boolean) => void;
  onAccessPatientDataChange: (value: boolean) => void;
  onSpecialConsiderationsChange: (value: string) => void;
}

interface CheckedItemsState {
  unrestricted: boolean;
  information: boolean;
  attendance: boolean;
  authority: boolean;
  patient: boolean;
}

export default function AuthorityAndAccessRights({
  accessConsultants,
  accessRecords,
  accessSystem,
  accessMeeting,
  accessPatientData,
  specialConsiderations,
  onAccessConsultantsChange,
  onAccessRecordsChange,
  onAccessSystemChange,
  onAccessMeetingChange,
  onAccessPatientDataChange,
  onSpecialConsiderationsChange
}: AuthorityAndAccessRightsProps) {
  const [checkedItems, setCheckedItems] = useState<CheckedItemsState>({
    unrestricted: false,
    information: false,
    attendance: false,
    authority: false,
    patient: false
  });

  const [initialDataLoaded, setInitialDataLoaded] = useState(false);

  
  useEffect(() => {
    if (accessRecords !== undefined && 
        accessSystem !== undefined && 
        accessMeeting !== undefined && 
        accessConsultants !== undefined && 
        accessPatientData !== undefined) {
      
      setCheckedItems({
        unrestricted: accessRecords,
        information: accessSystem,
        attendance: accessMeeting,
        authority: accessConsultants,
        patient: accessPatientData
      });
      
      setInitialDataLoaded(true);
    }
  }, [accessConsultants, accessRecords, accessSystem, accessMeeting, accessPatientData]);

  const handleCheckboxChange = (itemKey: keyof CheckedItemsState) => {
    const newValue = !checkedItems[itemKey];
    
    setCheckedItems(prev => ({
      ...prev,
      [itemKey]: newValue
    }));

    switch (itemKey) {
      case 'authority':
        onAccessConsultantsChange(newValue);
        break;
      case 'unrestricted':
        onAccessRecordsChange(newValue);
        break;
      case 'information':
        onAccessSystemChange(newValue);
        break;
      case 'attendance':
        onAccessMeetingChange(newValue);
        break;
      case 'patient':
        onAccessPatientDataChange(newValue);
        break;
      default:
        break;
    }
  };

  if (!initialDataLoaded) {
    return (
      <div className="mx-auto p-6">
        <Card>
          <CardHeader>
            <div className="flex items-center text-[#07838F]">
              <FaKey className='w-5 h-5 mr-2' />
              <CardTitle className="text-xl font-semibold">Authority & Access Rights</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center items-center h-40">
              <div className="text-gray-500">Loading access rights data...</div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center text-[#07838F]">
            <FaKey className='w-5 h-5 mr-2' />
            <CardTitle className="text-xl font-semibold">Authority & Access Rights</CardTitle>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Audit Authority Scope Section */}
          <div className="space-y-4">
            <h2 className="text-lg font-medium text-gray-700">Audit Authority Scope</h2>
            
            <div className="space-y-4">
              {/* First item */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="unrestricted"
                  checked={checkedItems.unrestricted}
                  onCheckedChange={() => handleCheckboxChange('unrestricted')}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label 
                    htmlFor="unrestricted"
                    className="text-sm font-normal leading-relaxed text-gray-600 cursor-pointer"
                  >
                    Unrestricted access to all organizational records, personnel, and physical properties
                  </Label>
                </div>
              </div>

              {/* Second item */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="information"
                  checked={checkedItems.information}
                  onCheckedChange={() => handleCheckboxChange('information')}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label 
                    htmlFor="information"
                    className="text-sm font-normal leading-relaxed text-gray-600 cursor-pointer"
                  >
                    Access to all information systems and applications
                  </Label>
                </div>
              </div>

              {/* Third item */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="attendance"
                  checked={checkedItems.attendance}
                  onCheckedChange={() => handleCheckboxChange('attendance')}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label 
                    htmlFor="attendance"
                    className="text-sm font-normal leading-relaxed text-gray-600 cursor-pointer"
                  >
                    Attendance at management and board meetings as required
                  </Label>
                </div>
              </div>

              {/* Fourth item */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="authority"
                  checked={checkedItems.authority}
                  onCheckedChange={() => handleCheckboxChange('authority')}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label 
                    htmlFor="authority"
                    className="text-sm font-normal leading-relaxed text-gray-600 cursor-pointer"
                  >
                    Authority to engage external consultants and specialists
                  </Label>
                </div>
              </div>

              {/* Fifth item */}
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="patient"
                  checked={checkedItems.patient}
                  onCheckedChange={() => handleCheckboxChange('patient')}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label 
                    htmlFor="patient"
                    className="text-sm font-normal leading-relaxed text-gray-600 cursor-pointer"
                  >
                    Access to patient data (with appropriate privacy controls)
                  </Label>
                </div>
              </div>
            </div>
          </div>

          {/* Special Considerations Section */}
          <div className="space-y-4">
            <h2 className="text-lg font-medium text-gray-700">Special Considerations / Restrictions</h2>
            
            <div className="space-y-2">
              <Textarea
                value={specialConsiderations || ''}
                onChange={(e) => onSpecialConsiderationsChange(e.target.value)}
                placeholder="Type any special considerations or restrictions here..."
                className="min-h-[100px] resize-y"
                maxLength={500}
              />
              <div className="text-xs text-gray-500 text-right">
                {specialConsiderations.length}/500 characters
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}