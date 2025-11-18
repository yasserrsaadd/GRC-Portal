 


// 'use client';
// import React, { useState } from 'react';
// import { createPortal } from 'react-dom';
// import { Plus, Edit2, Trash2, X, Search } from 'lucide-react';

// const LinkedRisksComponent = () => {
//   const [linkedRisks, setLinkedRisks] = useState([
//     {
//       id: 'IM057',
//       title: 'Carbon Emission Reporting Inaccuracy',
//       severity: 'High',
//       riskScore: 12
//     },
//     {
//       id: 'IM023',
//       title: 'Renewable Energy Supply Disruption',
//       severity: 'Medium',
//       riskScore: 8
//     }
//   ]);

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');

//   // قائمة المخاطر المتاحة للإضافة
//   const availableRisks = [
//     {
//       id: 'IM001',
//       title: 'Data Breach Security Risk',
//       severity: 'High',
//       riskScore: 15
//     },
//     {
//       id: 'IM015',
//       title: 'Supply Chain Vulnerability',
//       severity: 'Medium',
//       riskScore: 10
//     },
//     {
//       id: 'IM032',
//       title: 'Regulatory Compliance Failure',
//       severity: 'High',
//       riskScore: 13
//     },
//     {
//       id: 'IM044',
//       title: 'Operational Downtime Risk',
//       severity: 'Low',
//       riskScore: 5
//     },
//     {
//       id: 'IM067',
//       title: 'Cyber Security Threat',
//       severity: 'High',
//       riskScore: 14
//     },
//     {
//       id: 'IM089',
//       title: 'Financial Market Volatility',
//       severity: 'Medium',
//       riskScore: 9
//     }
//   ];

//   const getSeverityColor = (severity) => {
//     switch (severity) {
//       case 'High':
//         return 'bg-red-100 text-red-700';
//       case 'Medium':
//         return 'bg-yellow-100 text-yellow-700';
//       case 'Low':
//         return 'bg-green-100 text-green-700';
//       default:
//         return 'bg-gray-100 text-gray-700';
//     }
//   };

//   const handleAddRisk = (risk) => {
//     const exists = linkedRisks.some(r => r.id === risk.id);
//     if (!exists) {
//       setLinkedRisks([...linkedRisks, risk]);
//     }
//     setIsModalOpen(false);
//     setSearchQuery('');
//   };

//   const handleDeleteRisk = (riskId) => {
//     setLinkedRisks(linkedRisks.filter(risk => risk.id !== riskId));
//   };

//   // فلترة المخاطر حسب البحث
//   const filteredRisks = availableRisks.filter(risk => {
//     const query = searchQuery.toLowerCase();
//     return (
//       risk.id.toLowerCase().includes(query) ||
//       risk.title.toLowerCase().includes(query)
//     );
//   });

//   // Modal Component
//   const Modal = () => {
//     if (!isModalOpen) return null;

//     return createPortal(
//       <div className="fixed inset-0 z-[9999] flex items-center justify-center">
//         {/* Backdrop */}
//         <div 
//           className="absolute inset-0 bg-black/60 backdrop-blur-sm"
//           onClick={() => {
//             setIsModalOpen(false);
//             setSearchQuery('');
//           }}
//         />
        
//         {/* Modal Content */}
//         <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[85vh] flex flex-col animate-in fade-in zoom-in duration-200">
//           {/* Header */}
//           <div className="flex items-center justify-between p-6 border-b border-gray-200">
//             <div>
//               <h3 className="text-xl font-semibold text-gray-900">Add Linked Risk</h3>
//               <p className="text-sm text-gray-500 mt-1">Select a risk to link to this audit</p>
//             </div>
//             <button
//               type="button"
//               onClick={() => {
//                 setIsModalOpen(false);
//                 setSearchQuery('');
//               }}
//               className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           </div>

//           {/* Search */}
//           <div className="p-6 border-b border-gray-100">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search risks by ID or title..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
//               />
//             </div>
//           </div>

//           {/* Risk List */}
//           <div className="flex-1 overflow-y-auto p-6">
//             <div className="space-y-3">
//               {filteredRisks.length === 0 ? (
//                 <div className="text-center py-12 text-gray-500">
//                   <Search className="w-12 h-12 mx-auto mb-3 text-gray-300" />
//                   <p className="font-medium">No risks found</p>
//                   <p className="text-sm mt-1">Try adjusting your search</p>
//                 </div>
//               ) : (
//                 filteredRisks.map((risk) => {
//                   const isAlreadyLinked = linkedRisks.some(r => r.id === risk.id);
//                   return (
//                     <button
//                       key={risk.id}
//                       type="button"
//                       onClick={() => handleAddRisk(risk)}
//                       disabled={isAlreadyLinked}
//                       className={`w-full text-left p-4 rounded-lg border transition-all ${
//                         isAlreadyLinked
//                           ? 'bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed'
//                           : 'bg-white border-gray-200 hover:border-teal-500 hover:shadow-md hover:-translate-y-0.5'
//                       }`}
//                     >
//                       <div className="flex items-center gap-2 mb-2">
//                         <span className="text-sm font-semibold text-gray-900">{risk.id}</span>
//                         <span className={`px-2 py-0.5 text-xs font-medium rounded ${getSeverityColor(risk.severity)}`}>
//                           {risk.severity}
//                         </span>
//                         {isAlreadyLinked && (
//                           <span className="text-xs text-teal-600 ml-auto flex items-center gap-1">
//                             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                               <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                             </svg>
//                             Already linked
//                           </span>
//                         )}
//                       </div>
//                       <p className="text-sm text-gray-700 mb-1">{risk.title}</p>
//                       <p className="text-xs text-gray-500">Risk Score: {risk.riskScore}</p>
//                     </button>
//                   );
//                 })
//               )}
//             </div>
//           </div>

//           {/* Footer */}
//           <div className="p-6 border-t border-gray-200 bg-gray-50">
//             <button
//               type="button"
//               onClick={() => {
//                 setIsModalOpen(false);
//                 setSearchQuery('');
//               }}
//               className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       </div>,
//       document.body
//     );
//   };

//   return (
//     <>
//       <div className="w-full">
//         <div className="flex items-center gap-2 mb-4">
         
//           <h2 className="text-lg font-semibold text-gray-900">Linked Risks (from IRO Assessment)</h2>
//         </div>

//         <div className="space-y-3">
//           {linkedRisks.map((risk) => (
//             <div
//               key={risk.id}
//               className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors bg-white"
//             >
//               <div className="flex-1">
//                 <div className="flex items-center gap-2 mb-1">
//                   <span className="text-sm font-semibold text-gray-900">{risk.id}</span>
//                   <span className={`px-2 py-0.5 text-xs font-medium rounded ${getSeverityColor(risk.severity)}`}>
//                     {risk.severity}
//                   </span>
//                 </div>
//                 <p className="text-sm text-gray-700 mb-1">{risk.title}</p>
//                 <p className="text-xs text-gray-500">Current Risk Score: {risk.riskScore}</p>
//               </div>
//               <div className="flex items-center gap-2 ml-4">
//                 <button
//                   type="button"
//                   onClick={() => alert(`Edit risk ${risk.id}`)}
//                   className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
//                 >
//                   <Edit2 className="w-4 h-4" />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => handleDeleteRisk(risk.id)}
//                   className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
//                 >
//                   <Trash2 className="w-4 h-4" />
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="mt-4">
//           <button
//             type="button"
//             onClick={(e) => {
//               e.preventDefault();
//               setIsModalOpen(true);
//             }}
//             className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-teal-500 hover:text-teal-700 hover:bg-teal-50 transition-all flex items-center justify-center gap-2 bg-white"
//           >
//             <Plus className="w-5 h-5" />
//             <span className="font-medium">Link Additional Risks</span>
//           </button>
//         </div>
//       </div>

//       <Modal />
//     </>
//   );
// };

// export default LinkedRisksComponent;

'use client';

import { useEvaluationLookups } from '@/hooks/useEvaluationLookups';
import type { EvaluationFormValues } from '@/schemas/audit-system/evaluationSchema';
import { Check, Edit2, Plus, Search, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useFormContext } from 'react-hook-form';

type Risk = { code: string; riskTitle: string;riskLevel: string ;riskScore:number };

const LinkedRisksComponent = () => {
  const { setValue, watch } = useFormContext<EvaluationFormValues>();
  const { risksOptions: availableRisks, strategies, loading, error } = useEvaluationLookups();
  const [linkedRisks, setLinkedRisks] = useState<Risk[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const mitigation_id = watch("mitigation_strategy_id");
  const strategyRisks = mitigation_id ? strategies.find(s => s.value === mitigation_id)?.risks || [] : [];

  const handleAddRisk = (risk: Risk): void => {
    const exists = linkedRisks.some(r => r.code === risk.code);
    if (!exists) {
      setLinkedRisks([...linkedRisks, risk]);
    }
    setSearchQuery('');
  };

  const handleDeleteRisk = (riskCode: string): void => {
    setLinkedRisks(linkedRisks.filter(risk => risk.code !== riskCode));
  };

  // فلترة المخاطر حسب البحث
  const filteredRisks = availableRisks.filter(risk => {
    const query = searchQuery.toLowerCase();
    return (
      risk.code.toLowerCase().includes(query) ||
      risk.riskTitle.toLowerCase().includes(query)
    );
  });

  useEffect(() => {
    // تحديث الحقول في النموذج عند تغيير linkedRisks
    setValue('risk_ids', linkedRisks.map(risk => risk.code));
  }, [linkedRisks, setValue]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Only want to run when mitigation_id changes
  useEffect(() => {
    if(!availableRisks) return;
    if(linkedRisks.length === 0)
    setLinkedRisks(getlinkedRisks(strategyRisks, availableRisks));
  }, [mitigation_id]);

  // Modal Component
  const Modal = () => {
    if (!isModalOpen) return null;

    return createPortal(
      <div className="fixed inset-0 z-[9999] flex items-center justify-center">
        {/* Backdrop */}
        <button 
        type='button'
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => {
            setIsModalOpen(false);
            setSearchQuery('');
          }}
        />
        
        {/* Modal Content */}
        <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[85vh] flex flex-col animate-in fade-in zoom-in duration-200">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Add Linked Risk</h3>
              <p className="text-sm text-gray-500 mt-1">
                {loading.risks ? 'Loading risks...' : 'Select a risk to link to this audit'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setSearchQuery('');
              }}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search */}
          <div className="p-6 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search risks by ID or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Risk List */}
          <div className="flex-1 overflow-y-auto p-6">
            {loading.risks ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500 mx-auto mb-4"></div>
                <p className="text-gray-500">Loading risks...</p>
              </div>
            ) : error.risks ? (
              <div className="text-center py-12 text-red-500">
                <p className="font-medium">Failed to load risks</p>
                <p className="text-sm mt-1">{error.risks}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredRisks.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Search className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p className="font-medium">No risks found</p>
                    <p className="text-sm mt-1">Try adjusting your search</p>
                  </div>
                ) : (
                  filteredRisks.map((risk) => {
                    const isAlreadyLinked = linkedRisks.some(r => r.code === risk.code);
                    return (
                      <button
                        key={risk.code}
                        type="button"
                        onClick={() => handleAddRisk(risk)}
                        disabled={isAlreadyLinked}
                        className={`w-full text-left p-4 rounded-lg border transition-all ${
                          isAlreadyLinked
                            ? 'bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed'
                            : 'bg-white border-gray-200 hover:border-teal-500 hover:shadow-md hover:-translate-y-0.5'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-semibold text-gray-900">{risk.code}</span>
                          <span className={`px-2 py-0.5 text-xs font-medium rounded ${getSeverityColor(risk.riskLevel)}`}>
                            {risk.riskLevel}
                          </span>
                          {isAlreadyLinked && (
                            <span className="text-xs text-teal-600 ml-auto flex items-center gap-1">
                              <Check className="w-4 h-4" />       Already linked
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-700 mb-1">{risk.riskTitle}</p>
                        <p className="text-xs text-gray-500">Risk Score: {risk.riskScore}</p>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setSearchQuery('');
                
              }}
              className="px-6 py-2.5 bg-second border border-gray-300 text-gray-700 rounded-lg hover:bg-primary/100 transition-colors font-medium"
            >
              Submit
            </button>
          </div>
        </div>
      </div>,
      document.body
    );
  };

  return (
    <>
      <div className="w-full">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Linked Risks (from IRO Assessment)</h2>
        </div>

        <div className="space-y-3">
          {linkedRisks.map((risk) => (
            <div
              key={risk.code}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors bg-white"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-gray-900">{risk.code}</span>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded ${getSeverityColor(risk.riskLevel)}`}>
                    {risk.riskLevel}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-1">{risk.riskTitle}</p>
                <p className="text-xs text-gray-500">Current Risk Score: {risk.riskScore}</p>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <button
                  type="button"
                  onClick={() => alert(`Edit risk ${risk.code}`)}
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteRisk(risk.code)}
                  className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setIsModalOpen(true);
            }}
            disabled={loading.risks}
            className={`w-full p-4 border-2 border-dashed rounded-lg transition-all flex items-center justify-center gap-2 bg-white ${
              loading.risks
                ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                : 'border-gray-300 text-gray-600 hover:border-teal-500 hover:text-teal-700 hover:bg-teal-50'
            }`}
          >
            {loading.risks ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-400"></div>
                <span className="font-medium">Loading Risks...</span>
              </>
            ) : (
              <>
                <Plus className="w-5 h-5" />
                <span className="font-medium">Link Additional Risks</span>
              </>
            )}
          </button>
          {error.risks && (
            <p className="text-sm text-red-600 mt-2 text-center">{error.risks}</p>
          )}
        </div>
      </div>

      <Modal />
    </>
  );
};

export default LinkedRisksComponent;

 const getSeverityColor = (severity: string): string => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

const getlinkedRisks = (riskCodes: string[], availableRisks: Risk[]): Risk[] => {
  return availableRisks.filter(risk => riskCodes.includes(risk.code));
}