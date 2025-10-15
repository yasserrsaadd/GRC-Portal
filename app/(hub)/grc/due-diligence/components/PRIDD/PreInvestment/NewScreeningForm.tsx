'use client';

import { Button } from '@/components/common';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAlert } from '@/context/alert-context';
import { AiAnalysis, ESGAnalysis, excludedSectors } from '@/data/DueDiligence';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check } from 'lucide-react';
import React, { useState } from 'react';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { IoMdCheckmark } from 'react-icons/io';
import * as z from 'zod';
import UploadEvidence from '../../common/UploadEvidence';
import {
  INPUT_CLASS,
  SELECT_CONTENT_CLASS,
  SELECT_ITEM_CLASS,
  SELECT_TRIGGER_CLASS,
} from '../../DueDiliStyles';

const formSchema = z.object({
  companyName: z.string().min(1, 'Company Name is required'),
  companyWebsite: z.string().min(1, 'Company Website is required'),
  primarySector: z.string().min(1, 'Primary Sector is required'),
  excludedSectors: z.array(z.string()).optional(),
  focusAreas: z.array(z.string()).optional(),
});

type FormDataType = z.infer<typeof formSchema>;

export default function MultiStepForm() {
  const { addAlert } = useAlert();

  const methods = useForm<FormDataType>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      companyName: '',
      companyWebsite: '',
      primarySector: '',
      excludedSectors: [],
      focusAreas: [],
    },
  });

  const {
    handleSubmit,
    watch,
    setValue,
    control,
    trigger,
    clearErrors,
    formState: { errors },
  } = methods;

  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [error, setError] = useState<string>('');

  const watchedExcludedSectors = watch('excludedSectors') || [];
  const watchedFocusAreas = watch('focusAreas') || [];

  const updateFormData = (field: keyof FormDataType, value: any) => {
    setValue(field, value);
    if (error) setError('');
  };

  const validateStep = async (step: number): Promise<boolean> => {
    if (step === 1) {
      const isValid = await trigger(['companyName', 'companyWebsite', 'primarySector']);
      return isValid && !errors.companyName && !errors.companyWebsite && !errors.primarySector;
    }
    if (step === 2) {
      const hasExclusions = watchedExcludedSectors.length > 0;
      const hasFocus = watchedFocusAreas.length > 0;
      if (!hasExclusions && !hasFocus) {
        setError('Please select at least one excluded sector or focus area.');
        return false;
      }
      setError('');
      return true;
    }
    return true;
  };

  const nextStep = async () => {
    const isValid = await validateStep(currentStep);

    if (!isValid) {
      if (currentStep === 1) {
        setError('');
      }
      return;
    }

    clearErrors(['companyName', 'companyWebsite', 'primarySector']);

    if (currentStep < 3) {
      const newStep = currentStep + 1;
      setCurrentStep(newStep);
      setCompletedSteps((prev) => new Set([...prev, currentStep]));
      setError('');
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      setError('');
      if (currentStep === 2) {
        clearErrors(['companyName', 'companyWebsite', 'primarySector']);
      }
    }
  };

  const onSubmit = (data: FormDataType) => {
    if (currentStep !== 3) {
      return;
    }

    setCompletedSteps((prev) => new Set([...prev, 3]));

    console.log('Form Data:', data);

    addAlert({
      type: 'success',
      title: 'Submission success',
      description: 'Submitted successfully',
    });

    setCurrentStep(1);
    methods.reset();
    setCompletedSteps(new Set());
    setError('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (currentStep === 3) {
      handleSubmit(onSubmit)(e);
    } else {
      e.stopPropagation();
    }
  };

  const cancelForm = () => {
    setCurrentStep(1);
    methods.reset();
    setCompletedSteps(new Set());
    setError('');
  };

  const isStepCompleted = (step: number) => completedSteps.has(step);

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <p className="text-lg font-semibold">Step 1: Company Information</p>
            <div className="space-y-2">
              <Label htmlFor="companyName" className="text-secondery">
                Company Name
              </Label>
              <Input
                className={INPUT_CLASS}
                id="companyName"
                type="text"
                {...methods.register('companyName')}
                placeholder="Enter company name"
              />
              {errors.companyName && (
                <p className="text-red-500 text-sm">{errors.companyName.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="companyWebsite" className="text-secondery">
                Company Website
              </Label>
              <Input
                className={INPUT_CLASS}
                id="companyWebsite"
                type="text"
                {...methods.register('companyWebsite')}
                placeholder="Enter company website"
              />
              {errors.companyWebsite && (
                <p className="text-red-500 text-sm">{errors.companyWebsite.message}</p>
              )}
            </div>
            <p className="text-sm text-muted">
              AI will analyze public information from the website
            </p>
            <div className="space-y-2">
              <Label htmlFor="primarySector" className="text-secondery">
                Primary Sector
              </Label>
              <Controller
                name="primarySector"
                control={control}
                render={({ field }) => (
                  <div>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger id="primarySector" className={SELECT_TRIGGER_CLASS}>
                        <SelectValue placeholder="Select a sector" />
                      </SelectTrigger>
                      <SelectContent className={SELECT_CONTENT_CLASS}>
                        <SelectItem value="technology" className={SELECT_ITEM_CLASS}>
                          Technology
                        </SelectItem>
                        <SelectItem value="finance" className={SELECT_ITEM_CLASS}>
                          Finance
                        </SelectItem>
                        <SelectItem value="healthcare" className={SELECT_ITEM_CLASS}>
                          Healthcare
                        </SelectItem>
                        <SelectItem value="manufacturing" className={SELECT_ITEM_CLASS}>
                          Manufacturing
                        </SelectItem>
                        <SelectItem value="retail" className={SELECT_ITEM_CLASS}>
                          Retail
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.primarySector && (
                      <p className="text-red-500 text-sm">{errors.primarySector.message}</p>
                    )}
                  </div>
                )}
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <p className="text-lg font-semibold">Step 2: ESG Criteria & Exclusions</p>
            <div className="space-y-2">
              <Label className="mb-4">Excluded Sectors (Select any that your firm avoids)</Label>
              <div className="grid grid-cols-2 gap-4">
                {excludedSectors.map((sector) => (
                  <div key={sector} className="flex items-center space-x-2">
                    <Checkbox
                      id={sector}
                      checked={watchedExcludedSectors.includes(sector)}
                      onCheckedChange={(checked) => {
                        const newValue = checked
                          ? [...watchedExcludedSectors, sector]
                          : watchedExcludedSectors.filter((s) => s !== sector);
                        updateFormData('excludedSectors', newValue);
                      }}
                    />
                    <Label htmlFor={sector} className="text-secondery">
                      {sector}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label className="mb-4">ESG Analysis Focus Areas</Label>
              <div className="space-y-2">
                {ESGAnalysis.map((area) => (
                  <div key={area.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={area.value}
                      checked={watchedFocusAreas.includes(area.value)}
                      onCheckedChange={(checked) => {
                        const newValue = checked
                          ? [...watchedFocusAreas, area.value]
                          : watchedFocusAreas.filter((s) => s !== area.value);
                        updateFormData('focusAreas', newValue);
                      }}
                    />
                    <Label htmlFor={area.value} className="text-secondery">
                      {area.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <p className="text-lg font-semibold">Step 3: Document Upload & Analysis</p>
            <div className="space-y-2">
              <p className="text-secondery font-semibold">Upload Documents (Optional)</p>
              <UploadEvidence />
            </div>
            <div>
              <p className="font-semibold text-secondery">AI Analysis Will Include:</p>
              <ul className="mt-3 bg-[#E6F3F4] p-3 rounded-xl flex flex-col gap-2">
                {AiAnalysis.map((item, i) => (
                  <li
                    key={i}
                    className="font-medium text-[14px] flex gap-1 items-center dark:text-black"
                  >
                    <span className="p-1">
                      <IoMdCheckmark className="text-white bg-[#07838F] rounded-full p-0.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderProgressIndicator = () => (
    <div className="flex items-center justify-center mb-5 relative">
      <div className="flex justify-between w-full items-center max-w-xs mx-auto relative mt-2">
        {[1, 2, 3].map((step, index) => (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center relative z-10">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${
                  step < currentStep || isStepCompleted(step)
                    ? 'bg-accent text-white'
                    : step === currentStep
                      ? 'bg-white text-accent border-2 border-accent'
                      : 'bg-white text-gray-400 border-2 border-gray-300'
                }`}
              >
                {isStepCompleted(step) ? <Check className="w-8 h-8" /> : step}
              </div>
            </div>
            {index < 2 && (
              <div
                className={`flex-1 h-0.5 my-2 ${step < currentStep ? 'bg-accent' : 'bg-gray-200'}`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full max-h-[70vh] overflow-y-auto p-2">
      <FormProvider {...methods}>
        <div className="space-y-6">
          {renderProgressIndicator()}
          <div className="space-y-6" onSubmit={handleFormSubmit}>
            {renderStepContent()}
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <div className="flex justify-between items-center pt-4">
              {currentStep === 1 && (
                <Button type="button" variant="OUTLINED" className="py-3" onClick={cancelForm}>
                  Cancel
                </Button>
              )}
              {currentStep > 1 && (
                <Button type="button" variant="OUTLINED" className="px-3" onClick={prevStep}>
                  Previous
                </Button>
              )}
              <div className=" flex items-center justify-center text-sm">
                Step {currentStep} of 3
              </div>

              {currentStep < 3 ? (
                <Button type="button" variant="PRIMARY" className="px-6 py-3" onClick={nextStep}>
                  Next
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="PRIMARY"
                  className="py-3"
                  onClick={() => handleSubmit(onSubmit)()}
                >
                  Submit
                </Button>
              )}
            </div>
          </div>
        </div>
      </FormProvider>
    </div>
  );
}
