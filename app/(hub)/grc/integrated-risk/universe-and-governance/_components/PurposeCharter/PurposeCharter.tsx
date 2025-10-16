// "use client"
// import React, { useState, useEffect } from 'react'
// import AuditCharterManagement from './AuditCharterManagement'
// import FunctionPurposeAuthority from './FunctionPurposeAuthority';
// import AuthorityAndAccessRights from './AuthorityAndAccessRights';
// import IndependenceFramework from './IndependenceFramework';
// import StandardsAndQualityFramework from './StandardsAndQualityFramework';
// import CardsAndButtons from './CardsAndButtons';
// import { useAuthStore } from '@/lib/stores/authStore';

// type UploadedFile = {
//   name: string;
//   size: number;
//   type: string;
//   uploadDate: string;
//   isFromAPI: boolean;
// };

// export default function PurposeCharter() {

//   const { user, isAuthenticated, isLoading } = useAuthStore();

//   const [charterStatus, setCharterStatus] = useState('Draft');
//   const [approvingAuthority, setApprovingAuthority] = useState('');
//   const [nextReviewDate, setNextReviewDate] = useState('');
//   const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);

//   const [reportingRelationship, setReportingRelationship] = useState<string | null>('');
//   const [administrativeReporting, setAdministrativeReporting] = useState<string | null>('');
//   const [purposeStatement, setPurposeStatement] = useState('');
//   const [usersOptions, setUsersOptions] = useState<Array<{value: string, label: string}>>([]);

//   const [accessConsultants, setAccessConsultants] = useState(false);
//   const [accessRecords, setAccessRecords] = useState(false);
//   const [accessSystem, setAccessSystem] = useState(false);
//   const [accessMeeting, setAccessMeeting] = useState(false);
//   const [accessPatientData, setAccessPatientData] = useState(false);
//   const [specialConsiderations, setSpecialConsiderations] = useState('');
//   const [independencePolicy, setIndependencePolicy] = useState<string | null>(null);
//   const [conflictRegister, setConflictRegister] = useState(false);
//   const [externalRelationships, setExternalRelationships] = useState(false);
//   const [coolingOffPeriod, setCoolingOffPeriod] = useState(false);
//   const [independence_status, setIndependenceStatus] = useState<string | null>(null);
//   const [next_independence_review_at, setNextIndependenceReview] = useState('');
//   const [last_independence_review_at, setLastIndependenceReview] = useState('');
//   const [selectedStandards, setSelectedStandards] = useState<string | null>(null);
//   const [selectedQAP, setSelectedQAP] = useState<string | null>(null);
//   const [keyPerformanceIndicators, setKeyPerformanceIndicators] = useState('');


//     useEffect(() => {
//       if (user) {
//         const id = (user as any).id || (user as any)._id || 'current-user';
//         const labelName = (user as any).name || (user as any).email || 'Unknown';
//         const role = (user as any).role || (user as any).position || 'Current User';
//         setUsersOptions([
//           {
//             value: id,
//             label: `${labelName} - ${role}`
//           }
//         ]);
//       }
//     }, [user]);

//   if (isLoading) {
//     return <div>Loading...</div>;
//   }

//   if (!isAuthenticated || !user) {
//     return <div>Please login to access this page</div>;
//   }

//   return (
//     <>
//       <AuditCharterManagement
//         charterStatus={charterStatus}
//         approvingAuthority={approvingAuthority}
//         nextReviewDate={nextReviewDate}
//         uploadedFile={uploadedFile}
//         usersOptions={usersOptions}
//         onCharterStatusChange={setCharterStatus}
//         onApprovingAuthorityChange={setApprovingAuthority}
//         onNextReviewDateChange={setNextReviewDate}
//         onUploadedFileChange={setUploadedFile}
//       />

//       <FunctionPurposeAuthority
//         reportingRelationship={reportingRelationship}
//         administrativeReporting={administrativeReporting}
//         purposeStatement={purposeStatement}
//         onReportingRelationshipChange={setReportingRelationship}
//         onAdministrativeReportingChange={setAdministrativeReporting}
//         onPurposeStatementChange={setPurposeStatement}
//       />

//       <AuthorityAndAccessRights
//         accessConsultants={accessConsultants}
//         accessRecords={accessRecords}
//         accessSystem={accessSystem}
//         accessMeeting={accessMeeting}
//         accessPatientData={accessPatientData}
//         specialConsiderations={specialConsiderations}
//         onAccessConsultantsChange={setAccessConsultants}
//         onAccessRecordsChange={setAccessRecords}
//         onAccessSystemChange={setAccessSystem}
//         onAccessMeetingChange={setAccessMeeting}
//         onAccessPatientDataChange={setAccessPatientData}
//         onSpecialConsiderationsChange={setSpecialConsiderations}
//       />

//       <IndependenceFramework
//         independencePolicy={independencePolicy}
//         conflictRegister={conflictRegister}
//         externalRelationships={externalRelationships}
//         coolingOffPeriod={coolingOffPeriod}
//         onIndependencePolicyChange={setIndependencePolicy}
//         onConflictRegisterChange={setConflictRegister}
//         onExternalRelationshipsChange={setExternalRelationships}
//         onCoolingOffPeriodChange={setCoolingOffPeriod}
//         independence_status={independence_status}
//         onindependence_statusChange={setIndependenceStatus}
//         onnext_independence_review_atChange={setNextIndependenceReview}
//         next_independence_review_at={next_independence_review_at}
//         onlast_independence_review_atChange={setLastIndependenceReview}
//         last_independence_review_at={last_independence_review_at}
//       />

//       <StandardsAndQualityFramework
//         selectedStandards={selectedStandards}
//         selectedQAP={selectedQAP}
//         keyPerformanceIndicators={keyPerformanceIndicators}
//         onStandardsChange={setSelectedStandards}
//         onQAPChange={setSelectedQAP}
//         onKPIsChange={setKeyPerformanceIndicators}
//       />

//       <CardsAndButtons />
//     </>
//   )
// }


"use client"
import React, { useState, useEffect } from 'react'
import AuditCharterManagement from './AuditCharterManagement'
import FunctionPurposeAuthority from './FunctionPurposeAuthority';
import AuthorityAndAccessRights from './AuthorityAndAccessRights';
import IndependenceFramework from './IndependenceFramework';
import StandardsAndQualityFramework from './StandardsAndQualityFramework';
import CardsAndButtons from './CardsAndButtons';
import { useAuthStore } from '@/lib/stores/authStore';

type UploadedFile = {
  name: string;
  size: number;
  type: string;
  uploadDate: string;
  isFromAPI: boolean;
};

export default function PurposeCharter() {
  const { user, isAuthenticated, isLoading } = useAuthStore();

  const [charterStatus, setCharterStatus] = useState('Draft');
  const [approvingAuthority, setApprovingAuthority] = useState('');
  const [nextReviewDate, setNextReviewDate] = useState('');
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);

  const [reportingRelationship, setReportingRelationship] = useState<string | null>('');
  const [administrativeReporting, setAdministrativeReporting] = useState<string | null>('');
  const [purposeStatement, setPurposeStatement] = useState('');
  const [usersOptions, setUsersOptions] = useState<Array<{value: string, label: string}>>([]);

  const [accessConsultants, setAccessConsultants] = useState(false);
  const [accessRecords, setAccessRecords] = useState(false);
  const [accessSystem, setAccessSystem] = useState(false);
  const [accessMeeting, setAccessMeeting] = useState(false);
  const [accessPatientData, setAccessPatientData] = useState(false);
  const [specialConsiderations, setSpecialConsiderations] = useState('');
  const [independencePolicy, setIndependencePolicy] = useState<string | null>(null);
  const [conflictRegister, setConflictRegister] = useState(false);
  const [externalRelationships, setExternalRelationships] = useState(false);
  const [coolingOffPeriod, setCoolingOffPeriod] = useState(false);
  const [independence_status, setIndependenceStatus] = useState<string | null>(null);
  const [next_independence_review_at, setNextIndependenceReview] = useState('');
  const [last_independence_review_at, setLastIndependenceReview] = useState('');
  const [selectedStandards, setSelectedStandards] = useState<string | null>(null);
  const [selectedQAP, setSelectedQAP] = useState<string | null>(null);
  const [keyPerformanceIndicators, setKeyPerformanceIndicators] = useState('');

  //  save
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    //FOR API
  };

  const handleFileUpload = (fileData: UploadedFile | null) => {
    setUploadedFile(fileData);
  };

  
  useEffect(() => {
    if (user) {
      const id = (user as any).id || (user as any)._id || 'current-user';
      const labelName = (user as any).name || (user as any).email || 'Unknown';
      const role = (user as any).role || (user as any).position || 'Current User';
      
      setUsersOptions([
        {
          value: id,
          label: `${labelName} - ${role}`
        }
      ]);
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="p-6 flex justify-center items-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="p-6 flex justify-center items-center h-64">
        <div className="text-red-500">Please login to access this page</div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <form onSubmit={handleSave}>
        <AuditCharterManagement
          charterStatus={charterStatus}
          approvingAuthority={approvingAuthority}
          nextReviewDate={nextReviewDate}
          uploadedFile={uploadedFile}
          usersOptions={usersOptions}
          onCharterStatusChange={setCharterStatus}
          onApprovingAuthorityChange={setApprovingAuthority}
          onNextReviewDateChange={setNextReviewDate}
          onUploadedFileChange={handleFileUpload}
        />

        <FunctionPurposeAuthority
          reportingRelationship={reportingRelationship}
          administrativeReporting={administrativeReporting}
          purposeStatement={purposeStatement}
          onReportingRelationshipChange={setReportingRelationship}
          onAdministrativeReportingChange={setAdministrativeReporting}
          onPurposeStatementChange={setPurposeStatement}
        />

        <AuthorityAndAccessRights
          accessConsultants={accessConsultants}
          accessRecords={accessRecords}
          accessSystem={accessSystem}
          accessMeeting={accessMeeting}
          accessPatientData={accessPatientData}
          specialConsiderations={specialConsiderations}
          onAccessConsultantsChange={setAccessConsultants}
          onAccessRecordsChange={setAccessRecords}
          onAccessSystemChange={setAccessSystem}
          onAccessMeetingChange={setAccessMeeting}
          onAccessPatientDataChange={setAccessPatientData}
          onSpecialConsiderationsChange={setSpecialConsiderations}
        />

        <IndependenceFramework
          independencePolicy={independencePolicy}
          conflictRegister={conflictRegister}
          externalRelationships={externalRelationships}
          coolingOffPeriod={coolingOffPeriod}
          onIndependencePolicyChange={setIndependencePolicy}
          onConflictRegisterChange={setConflictRegister}
          onExternalRelationshipsChange={setExternalRelationships}
          onCoolingOffPeriodChange={setCoolingOffPeriod}
          independence_status={independence_status}
          onindependence_statusChange={setIndependenceStatus}
          onnext_independence_review_atChange={setNextIndependenceReview}
          next_independence_review_at={next_independence_review_at}
          onlast_independence_review_atChange={setLastIndependenceReview}
          last_independence_review_at={last_independence_review_at}
        />

        <StandardsAndQualityFramework
          selectedStandards={selectedStandards}
          selectedQAP={selectedQAP}
          keyPerformanceIndicators={keyPerformanceIndicators}
          onStandardsChange={setSelectedStandards}
          onQAPChange={setSelectedQAP}
          onKPIsChange={setKeyPerformanceIndicators}
        />

        <CardsAndButtons />

        
        <div className="flex justify-end space-x-2 p-4 mt-4">
          <button 
            type="submit" 
            className="px-4 py-2 bg-[#07838F] text-white text-sm rounded hover:bg-[#025c64] transition-colors"
          >
            Save & Update
          </button>
        </div>
      </form>
    </div>
  );
}