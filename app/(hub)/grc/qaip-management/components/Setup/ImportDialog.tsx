// import { useState, useEffect } from 'react';
// import { CheckCircle2, Loader2 } from 'lucide-react';
// import { Button } from '@/components/common';
// import {
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';

// interface ImportDialogProps {
//   onImportComplete: () => void;
// }

// interface Step {
//   number: number;
//   title: string;
//   description: string;
//   status: 'pending' | 'processing' | 'completed';
// }

// export function ImportDialog({ onImportComplete }: ImportDialogProps) {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [isComplete, setIsComplete] = useState(false);
  
//   const [steps, setSteps] = useState<Step[]>([
//     {
//       number: 1,
//       title: 'Processing File',
//       description: 'Validating framework format and extracting content...',
//       status: 'pending',
//     },
//     {
//       number: 2,
//       title: 'Mapping Standards',
//       description: 'Creating relationships and evidence links...',
//       status: 'pending',
//     },
//     {
//       number: 3,
//       title: 'AI Analysis',
//       description: 'Suggesting evidence and best practices...',
//       status: 'pending',
//     },
//     {
//       number: 4,
//       title: 'Finalizing Setup',
//       description: 'Preparing your QAIP dashboard...',
//       status: 'pending',
//     },
//   ]);

//   useEffect(() => {
//     if (currentStep < steps.length) {
//       // Set current step to processing
//       setSteps(prev => prev.map((step, idx) => ({
//         ...step,
//         status: idx === currentStep ? 'processing' : idx < currentStep ? 'completed' : 'pending'
//       })));

//       // Simulate processing time for each step
//       const timer = setTimeout(() => {
//         setSteps(prev => prev.map((step, idx) => ({
//           ...step,
//           status: idx === currentStep ? 'completed' : step.status
//         })));
        
//         if (currentStep === steps.length - 1) {
//           setTimeout(() => setIsComplete(true), 500);
//         } else {
//           setCurrentStep(prev => prev + 1);
//         }
//       }, 6000);

//       return () => clearTimeout(timer);
//     }
//   }, [currentStep, steps.length]);

//   const getStepStyles = (status: Step['status']) => {
//     switch (status) {
//       case 'processing':
//         return {
//           border: 'border-l-4 border-[#359A9B]',
//           background: 'bg-[#359A9B]/10',
//           icon: 'text-[#359A9B]',
//         };
//       case 'completed':
//         return {
//           border: 'border-l-4 border-green-500',
//           background: 'bg-green-50 dark:bg-green-900/20',
//           icon: 'text-green-600 dark:text-green-400',
//         };
//       default:
//         return {
//           border: 'border-l-4 border-gray-300 dark:border-gray-700',
//           background: 'bg-gray-50 dark:bg-gray-900',
//           icon: 'text-gray-400',
//         };
//     }
//   };

//   const handleStart = () => {
//     onImportComplete();
//   };

//   return (
//     <DialogContent className="bg-white dark:bg-[#161616] border-subtle sm:max-w-xl lg:max-w-2xl">
//       <DialogHeader>
//         <DialogTitle>Importing Custom Framework</DialogTitle>
//       </DialogHeader>

//       {!isComplete ? (
//         <div className="space-y-4 py-4">
//           {steps.map((step) => {
//             const styles = getStepStyles(step.status);
            
//             return (
//               <div
//                 key={step.number}
//                 className={`
//                   ${styles.border} ${styles.background}
//                   p-4 rounded-lg transition-all duration-300
//                 `}
//               >
//                 <div className="flex items-start space-x-4">
//                   <div className="flex-shrink-0 mt-1">
//                     {step.status === 'processing' ? (
//                       <div className="w-8 h-8 flex items-center justify-center">
//                         <Loader2 className={`w-6 h-6 ${styles.icon} animate-spin`} />
//                       </div>
//                     ) : step.status === 'completed' ? (
//                       <div className="w-8 h-8 flex items-center justify-center">
//                         <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold text-sm">
//                           {step.number}
//                         </div>
//                       </div>
//                     ) : (
//                       <div className="w-8 h-8 flex items-center justify-center">
//                         <div className="w-7 h-7 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 font-semibold text-sm">
//                           {step.number}
//                         </div>
//                       </div>
//                     )}
//                   </div>
                  
//                   <div className="flex-1 min-w-0">
//                     <h3 className={`
//                       font-semibold text-sm mb-1 transition-colors
//                       ${step.status === 'pending' 
//                         ? 'text-gray-500 dark:text-gray-400' 
//                         : 'text-gray-900 dark:text-gray-100'
//                       }
//                     `}>
//                       {step.title}
//                     </h3>
//                     <p className={`
//                       text-xs transition-colors
//                       ${step.status === 'pending'
//                         ? 'text-gray-400 dark:text-gray-500'
//                         : 'text-gray-600 dark:text-gray-400'
//                       }
//                     `}>
//                       {step.description}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       ) : (
//         <div className="py-8 space-y-6">
//           <div className="flex flex-col items-center justify-center space-y-4 animate-in fade-in zoom-in duration-500">
//             <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
//               <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400" />
//             </div>
//             <div className="text-center space-y-1">
//               <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
//                 Import Complete!
//               </h3>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 Your custom framework has been successfully imported
//               </p>
//             </div>
//           </div>

//           <Button
//             variant="PRIMARY"
//             className="w-full py-3 font-medium"
//             onClick={handleStart}
//           >
//             Start
//           </Button>
//         </div>
//       )}
//     </DialogContent>
//   );
// }







// import { useState, useEffect } from 'react';
// import { CheckCircle2, Loader2 } from 'lucide-react';
// import { Button } from '@/components/common';
// import {
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';

// interface ImportDialogProps {
//   onImportComplete: () => void;
// }

// interface Step {
//   number: number;
//   title: string;
//   description: string;
//   status: 'pending' | 'processing' | 'completed';
// }

// export function ImportDialog({ onImportComplete }: ImportDialogProps) {
//   const [currentStep, setCurrentStep] = useState(0);
//   const [isComplete, setIsComplete] = useState(false);
//   const [hasStarted, setHasStarted] = useState(false);
  
//   const [steps, setSteps] = useState<Step[]>([
//     {
//       number: 1,
//       title: 'Processing File',
//       description: 'Validating framework format and extracting content...',
//       status: 'pending',
//     },
//     {
//       number: 2,
//       title: 'Mapping Standards',
//       description: 'Creating relationships and evidence links...',
//       status: 'pending',
//     },
//     {
//       number: 3,
//       title: 'AI Analysis',
//       description: 'Suggesting evidence and best practices...',
//       status: 'pending',
//     },
//     {
//       number: 4,
//       title: 'Finalizing Setup',
//       description: 'Preparing your QAIP dashboard...',
//       status: 'pending',
//     },
//   ]);

//   useEffect(() => {
//     if (hasStarted && currentStep < steps.length) {
//       // Set current step to processing
//       setSteps(prev => prev.map((step, idx) => ({
//         ...step,
//         status: idx === currentStep ? 'processing' : idx < currentStep ? 'completed' : 'pending'
//       })));

//       // Simulate processing time for each step
//       const timer = setTimeout(() => {
//         setSteps(prev => prev.map((step, idx) => ({
//           ...step,
//           status: idx === currentStep ? 'completed' : step.status
//         })));
        
//         if (currentStep === steps.length - 1) {
//           setTimeout(() => setIsComplete(true), 500);
//         } else {
//           setCurrentStep(prev => prev + 1);
//         }
//       }, 2500);

//       return () => clearTimeout(timer);
//     }
//   }, [currentStep, steps.length, hasStarted]);

//   const handleStartImport = () => {
//     setHasStarted(true);
//   };

//   const getStepStyles = (status: Step['status']) => {
//     switch (status) {
//       case 'processing':
//         return {
//           border: 'border-l-4 border-[#359A9B]',
//           background: 'bg-[#359A9B]/10',
//           icon: 'text-[#359A9B]',
//         };
//       case 'completed':
//         return {
//           border: 'border-l-4 border-green-500',
//           background: 'bg-green-50 dark:bg-green-900/20',
//           icon: 'text-green-600 dark:text-green-400',
//         };
//       default:
//         return {
//           border: 'border-l-4 border-gray-300 dark:border-gray-700',
//           background: 'bg-gray-50 dark:bg-gray-900',
//           icon: 'text-gray-400',
//         };
//     }
//   };

//   const handleStart = () => {
//     onImportComplete();
//   };

//   return (
//     <DialogContent className="bg-white dark:bg-[#161616] border-subtle max-w-2xl">
//       <DialogHeader>
//         <DialogTitle>Importing Custom Framework</DialogTitle>
//       </DialogHeader>

//       {!hasStarted ? (
//         <div className="py-8 space-y-6">
//           <div className="text-center space-y-4">
//             <div className="w-16 h-16 mx-auto rounded-full bg-[#359A9B]/10 flex items-center justify-center">
//               <CheckCircle2 className="w-8 h-8 text-[#359A9B]" />
//             </div>
//             <div className="space-y-2">
//               <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
//                 Ready to Import
//               </h3>
//               <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
//                 Your file is ready to be processed. Click the button below to start importing your custom framework.
//               </p>
//             </div>
//           </div>

//           <Button
//             variant="PRIMARY"
//             className="w-full py-3 font-medium"
//             onClick={handleStartImport}
//           >
//             Start Import
//           </Button>
//         </div>
//       ) : !isComplete ? (
//         <div className="space-y-4 py-4">
//           {steps.map((step) => {
//             const styles = getStepStyles(step.status);
            
//             return (
//               <div
//                 key={step.number}
//                 className={`
//                   ${styles.border} ${styles.background}
//                   p-4 rounded-lg transition-all duration-300
//                 `}
//               >
//                 <div className="flex items-start space-x-4">
//                   <div className="flex-shrink-0 mt-1">
//                     {step.status === 'processing' ? (
//                       <div className="w-8 h-8 flex items-center justify-center">
//                         <Loader2 className={`w-6 h-6 ${styles.icon} animate-spin`} />
//                       </div>
//                     ) : step.status === 'completed' ? (
//                       <div className="w-8 h-8 flex items-center justify-center">
//                         <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold text-sm">
//                           {step.number}
//                         </div>
//                       </div>
//                     ) : (
//                       <div className="w-8 h-8 flex items-center justify-center">
//                         <div className="w-7 h-7 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 font-semibold text-sm">
//                           {step.number}
//                         </div>
//                       </div>
//                     )}
//                   </div>
                  
//                   <div className="flex-1 min-w-0">
//                     <h3 className={`
//                       font-semibold text-sm mb-1 transition-colors
//                       ${step.status === 'pending' 
//                         ? 'text-gray-500 dark:text-gray-400' 
//                         : 'text-gray-900 dark:text-gray-100'
//                       }
//                     `}>
//                       {step.title}
//                     </h3>
//                     <p className={`
//                       text-xs transition-colors
//                       ${step.status === 'pending'
//                         ? 'text-gray-400 dark:text-gray-500'
//                         : 'text-gray-600 dark:text-gray-400'
//                       }
//                     `}>
//                       {step.description}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       ) : (
//         <div className="py-8 space-y-6">
//           <div className="flex flex-col items-center justify-center space-y-4 animate-in fade-in zoom-in duration-500">
//             <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
//               <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400" />
//             </div>
//             <div className="text-center space-y-1">
//               <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
//                 Import Complete!
//               </h3>
//               <p className="text-sm text-gray-600 dark:text-gray-400">
//                 Your custom framework has been successfully imported
//               </p>
//             </div>
//           </div>

//           <Button
//             variant="PRIMARY"
//             className="w-full py-3 font-medium"
//             onClick={handleStart}
//           >
//             Start
//           </Button>
//         </div>
//       )}
//     </DialogContent>
//   );
// }




import { useState, useEffect } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/common';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ImportDialogProps {
  onImportComplete: () => void;
}

interface Step {
  number: number;
  title: string;
  description: string;
  status: 'pending' | 'processing' | 'completed';
}

export function ImportDialog({ onImportComplete }: ImportDialogProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  
  const [steps, setSteps] = useState<Step[]>([
    {
      number: 1,
      title: 'Processing File',
      description: 'Validating framework format and extracting content...',
      status: 'pending',
    },
    {
      number: 2,
      title: 'Mapping Standards',
      description: 'Creating relationships and evidence links...',
      status: 'pending',
    },
    {
      number: 3,
      title: 'AI Analysis',
      description: 'Suggesting evidence and best practices...',
      status: 'pending',
    },
    {
      number: 4,
      title: 'Finalizing Setup',
      description: 'Preparing your QAIP dashboard...',
      status: 'pending',
    },
  ]);

  useEffect(() => {
    if (hasStarted && currentStep < steps.length) {
      // Set current step to processing
      setSteps(prev => prev.map((step, idx) => ({
        ...step,
        status: idx === currentStep ? 'processing' : idx < currentStep ? 'completed' : 'pending'
      })));

      // Simulate processing time for each step
      const timer = setTimeout(() => {
        setSteps(prev => prev.map((step, idx) => ({
          ...step,
          status: idx === currentStep ? 'completed' : step.status
        })));
        
        if (currentStep === steps.length - 1) {
          setTimeout(() => setIsComplete(true), 500);
        } else {
          setCurrentStep(prev => prev + 1);
        }
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [currentStep, steps.length, hasStarted]);

  const handleStartImport = () => {
    setHasStarted(true);
  };

  const getStepStyles = (status: Step['status']) => {
    switch (status) {
      case 'processing':
        return {
          border: 'border-l-4 border-[#359A9B]',
          background: 'bg-[#359A9B]/10',
          icon: 'text-[#359A9B]',
        };
      case 'completed':
        return {
          border: 'border-l-4 border-green-500',
          background: 'bg-green-50 dark:bg-green-900/20',
          icon: 'text-green-600 dark:text-green-400',
        };
      default:
        return {
          border: 'border-l-4 border-gray-300 dark:border-gray-700',
          background: 'bg-gray-50 dark:bg-gray-900',
          icon: 'text-gray-400',
        };
    }
  };

  const handleStart = () => {
    onImportComplete();
  };

  return (
    <DialogContent className="bg-white dark:bg-[#161616] border-subtle max-w-2xl">
      <DialogHeader>
        <DialogTitle>Importing Custom Framework</DialogTitle>
      </DialogHeader>

      {!hasStarted ? (
        <div className="py-8 space-y-6">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#359A9B]/10 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-[#359A9B]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Ready to Import
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                Your file is ready to be processed. Click the button below to start importing your custom framework.
              </p>
            </div>
          </div>

          <Button
            variant="PRIMARY"
            className="w-full py-3 font-medium"
            onClick={handleStartImport}
          >
            Start Import
          </Button>
        </div>
      ) : !isComplete ? (
        <div className="space-y-4 py-4">
          {steps.map((step) => {
            const styles = getStepStyles(step.status);
            
            return (
              <div
                key={step.number}
                className={`
                  ${styles.border} ${styles.background}
                  p-4 rounded-lg transition-all duration-300
                `}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1">
                    {step.status === 'processing' ? (
                      <div className="w-8 h-8 flex items-center justify-center">
                        <Loader2 className={`w-6 h-6 ${styles.icon} animate-spin`} />
                      </div>
                    ) : step.status === 'completed' ? (
                      <div className="w-8 h-8 flex items-center justify-center">
                        <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold text-sm">
                          {step.number}
                        </div>
                      </div>
                    ) : (
                      <div className="w-8 h-8 flex items-center justify-center">
                        <div className="w-7 h-7 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 font-semibold text-sm">
                          {step.number}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={`
                      font-semibold text-sm mb-1 transition-colors
                      ${step.status === 'pending' 
                        ? 'text-gray-500 dark:text-gray-400' 
                        : 'text-gray-900 dark:text-gray-100'
                      }
                    `}>
                      {step.title}
                    </h3>
                    <p className={`
                      text-xs transition-colors
                      ${step.status === 'pending'
                        ? 'text-gray-400 dark:text-gray-500'
                        : 'text-gray-600 dark:text-gray-400'
                      }
                    `}>
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-8 space-y-6">
          <div className="flex flex-col items-center justify-center space-y-4 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Import Complete!
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Your custom framework has been successfully imported
              </p>
            </div>
          </div>

          <Button
            variant="PRIMARY"
            className="w-full py-3 font-medium"
            onClick={handleStart}
          >
            Start
          </Button>
        </div>
      )}
    </DialogContent>
  );
}