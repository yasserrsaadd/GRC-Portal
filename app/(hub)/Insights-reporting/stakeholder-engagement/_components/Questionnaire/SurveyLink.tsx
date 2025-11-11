// 'use client';

// import { Check, Clipboard } from 'lucide-react';
// import { useParams } from 'next/navigation';
// import type React from 'react';
// import { useState } from 'react';
// import { Button } from '@/components/common';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import {
//   INPUT_CLASS,
//   SELECT_CONTENT_CLASS,
//   SELECT_ITEM_CLASS,
//   SELECT_TRIGGER_CLASS,
// } from '../../utils/styles';

// const API_URL = process.env.NEXT_PUBLIC_S3_URL;
// const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

// interface SurveyLinkProps {
//   setSurveyLink: React.Dispatch<React.SetStateAction<{ url: string } | null>>;
// }

// function SurveyLink({ setSurveyLink }: SurveyLinkProps) {
//   const [duration, setDuration] = useState('');
//   const [unit, setUnit] = useState('');
//   const [surveyLink, setLocalSurveyLink] = useState<{ url: string } | null>(null);
//   const [copied, setCopied] = useState(false);

//   const params = useParams();
//   const surveyId = params?.id;

//   const numbers = Array.from({ length: 100 }, (_, i) => ({
//     value: `${i + 1}`,
//     label: `${i + 1}`,
//   }));

//   const timeUnits = [
//     { value: 'days', label: 'Days' },
//     { value: 'hours', label: 'Hours' },
//   ];

//   const generateSurveyLink = async () => {
//     if (!surveyId) {
//       return;
//     }

//     try {
//       const response = await fetch(`${API_URL}/survey/${surveyId}/generate-link`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${AUTH_TOKEN}`,
//         },
//         body: JSON.stringify({
//           expiresIn: Number(duration) || 0,
//           unit: unit,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       setLocalSurveyLink(data);
//       setSurveyLink(data);
//     } catch (error) {}
//   };

//   const handleCopy = async (text: string) => {
//     try {
//       await navigator.clipboard.writeText(text);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 3000);
//     } catch (error) {}
//   };

//   return (
//     <div className="p-5 border border-subtle rounded-sm shadow-sm">
//       <h2 className="text-xl font-bold">Share Survey Link</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
//         <div className="flex-1 space-y-2">
//           <Label htmlFor="duration">Duration</Label>
//           <Select value={duration} onValueChange={(value) => setDuration(value)}>
//             <SelectTrigger id="duration" className={SELECT_TRIGGER_CLASS}>
//               <SelectValue placeholder="Select a number" />
//             </SelectTrigger>
//             <SelectContent className={SELECT_CONTENT_CLASS}>
//               {numbers.map((option) => (
//                 <SelectItem key={option.value} value={option.value} className={SELECT_ITEM_CLASS}>
//                   {option.label}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>

//         <div className="flex-1 space-y-2">
//           <Label htmlFor="unit">Unit</Label>
//           <Select value={unit} onValueChange={setUnit}>
//             <SelectTrigger id="unit" className={SELECT_TRIGGER_CLASS}>
//               <SelectValue placeholder="Select unit" />
//             </SelectTrigger>
//             <SelectContent className={SELECT_CONTENT_CLASS}>
//               {timeUnits.map((option) => (
//                 <SelectItem key={option.value} value={option.value} className={SELECT_ITEM_CLASS}>
//                   {option.label}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>
//       </div>

//       <Button
//         className={`mt-5 ${!duration || !unit ? 'cursor-not-allowed opacity-50' : ''}`}
//         variant="PRIMARY"
//         onClick={generateSurveyLink}
//         disabled={!duration || !unit}
//       >
//         Generate Survey Link
//       </Button>

//       <div className="mt-4 py-4 border-t border-subtle">
//         {surveyLink?.url && (
//           <div className="space-y-2">
//             <p className="text-sm text-secondery">
//               Your survey is accessible via the following link:
//             </p>
//             <div className="flex items-center gap-2">
//               <Input value={surveyLink.url} readOnly className={INPUT_CLASS} />
//               <Button
//                 className="flex items-center gap-1"
//                 variant="PRIMARY"
//                 onClick={() => handleCopy(surveyLink.url)}
//               >
//                 {!copied ? (
//                   <>
//                     <Clipboard className="w-4 h-4 mr-1" />
//                     Copy
//                   </>
//                 ) : (
//                   <>
//                     <Check className="w-4 h-4 mr-1" />
//                     Copied!
//                   </>
//                 )}
//               </Button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default SurveyLink;

'use client';

import { Button } from '@/components/common';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Requests from '@/lib/api';
import { Check, Clipboard } from 'lucide-react';
import { useParams } from 'next/navigation';
import type React from 'react';
import { useState } from 'react';
import {
  INPUT_CLASS,
  SELECT_CONTENT_CLASS,
  SELECT_ITEM_CLASS,
  SELECT_TRIGGER_CLASS,
} from '../../utils/styles';

interface SurveyLinkProps {
  setSurveyLink: React.Dispatch<React.SetStateAction<{ url: string } | null>>;
}

function SurveyLink({ setSurveyLink }: SurveyLinkProps) {
  const [duration, setDuration] = useState('');
  const [unit, setUnit] = useState('');
  const [surveyLink, setLocalSurveyLink] = useState<{ url: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const params = useParams();
  const surveyId = params?.id as string;

  const numbers = Array.from({ length: 100 }, (_, i) => ({
    value: `${i + 1}`,
    label: `${i + 1}`,
  }));

  const timeUnits = [
    { value: 'days', label: 'Days' },
    { value: 'hours', label: 'Hours' },
  ];

  const generateSurveyLink = async () => {
    if (!surveyId) {
      return;
    }

    try {
      const response = await Requests.S3.generateSurveyLink(surveyId, {
        duration: Number(duration),
        unit,
      });

      console.log('Generate Link Response:', response);

      setLocalSurveyLink(response);
      setSurveyLink(response);
    } catch (error: any) {
      console.error('Generate link error:', error);
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (error) {}
  };

  return (
    <div className="p-5 border border-subtle rounded-sm shadow-sm">
      <h2 className="text-xl font-bold">Share Survey Link</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        <div className="flex-1 space-y-2">
          <Label htmlFor="duration">Duration</Label>
          <Select value={duration} onValueChange={(value) => setDuration(value)}>
            <SelectTrigger id="duration" className={SELECT_TRIGGER_CLASS}>
              <SelectValue placeholder="Select a number" />
            </SelectTrigger>
            <SelectContent className={SELECT_CONTENT_CLASS}>
              {numbers.map((option) => (
                <SelectItem key={option.value} value={option.value} className={SELECT_ITEM_CLASS}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 space-y-2">
          <Label htmlFor="unit">Unit</Label>
          <Select value={unit} onValueChange={setUnit}>
            <SelectTrigger id="unit" className={SELECT_TRIGGER_CLASS}>
              <SelectValue placeholder="Select unit" />
            </SelectTrigger>
            <SelectContent className={SELECT_CONTENT_CLASS}>
              {timeUnits.map((option) => (
                <SelectItem key={option.value} value={option.value} className={SELECT_ITEM_CLASS}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button
        className={`mt-5 ${!duration || !unit ? 'cursor-not-allowed opacity-50' : ''}`}
        variant="PRIMARY"
        onClick={generateSurveyLink}
        disabled={!duration || !unit}
      >
        Generate Survey Link
      </Button>

      <div className="mt-4 py-4 border-t border-subtle">
        {surveyLink?.url && (
          <div className="space-y-2">
            <p className="text-sm text-secondery">
              Your survey is accessible via the following link:
            </p>
            <div className="flex items-center gap-2">
              <Input value={surveyLink.url} readOnly className={INPUT_CLASS} />
              <Button
                className="flex items-center gap-1"
                variant="PRIMARY"
                onClick={() => handleCopy(surveyLink.url)}
              >
                {!copied ? (
                  <>
                    <Clipboard className="w-4 h-4 mr-1" />
                    Copy
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 mr-1" />
                    Copied!
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SurveyLink;
