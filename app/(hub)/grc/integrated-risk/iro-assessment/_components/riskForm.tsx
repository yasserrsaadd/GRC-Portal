'use client';
import { Button } from '@/components/common';
import GlobalAccordion from '@/components/globalAccordion/GlobalAccordion';
import React from 'react';
import { FormProvider } from 'react-hook-form';
import { AiOutlineSave } from 'react-icons/ai';

// Import utilities and components
import { Spinner } from '@/components/ui/spinner';
import { getFormSections } from './components/FormSectionConfig';
import RiskCalculationWidget from './components/RiskCalculationWidget';
import { useRiskFormHook } from './hooks/useRiskForm';

interface RiskFormProps {
  mode: 'view' | 'edit' | 'add';
  riskId: string | undefined;
}

const RiskForm: React.FC<RiskFormProps> = ({ mode, riskId }) => {
  // Use custom hook for form management
  const { methods, loading, isViewMode, onSubmit, handleValidationError } = useRiskFormHook({
    mode,
    riskId,
  });

  // Get form sections configuration
  const formsContent = getFormSections(isViewMode);
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit, handleValidationError)}
        className="border-2 border-border rounded-xl shadow-sm p-4 space-y-7"
      >
        <h2 className="text-sm font-semibold">Impact, Risk & Opportunity (IRO) Assessment</h2>

        {/* Live Risk Calculation Widget */}
        <RiskCalculationWidget />

        {/* Dynamic Form Sections */}
        {formsContent.map((form) => (
          <GlobalAccordion
            key={form.id}
            withBorder="border-2 border-border-muted p-1 rounded-xl"
            title={
              <h3 className="flex items-center gap-3">
                {form.icon}
                {form.title} {form.badge}
              </h3>
            }
          >
            {form.component}
          </GlobalAccordion>
        ))}

        <div className="flex gap-3 mt-6 justify-end">
          <Button
            type="button"
            onClick={() => window.history.back()}
            className="px-6 py-2 rounded-md bg-bg-4 text-text-muted cursor-pointer hover:bg-warning/20 transition font-medium"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading || isViewMode}
            className="flex items-center gap-2 px-6 py-2 rounded-md bg-primary text-white font-medium transition hover:bg-primary/70 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <AiOutlineSave size={19} />
            {loading ? (
              <div className="flex items-center gap-2">
                <Spinner />
                <span>save</span>
              </div>
            ) : (
              'Save'
            )}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

export default RiskForm;
