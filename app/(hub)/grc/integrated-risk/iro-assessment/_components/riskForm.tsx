'use client';
import React from 'react';
import { FormProvider } from 'react-hook-form';
import { Button } from '@/components/common';
import GlobalAccordion from '@/components/globalAccordion/GlobalAccordion';
import RiskSystemRelationships from '@/components/iroSystem/assessment/RiskSystemRelationships';
import { Badge } from '@/components/ui/badge';
import { AiOutlineSave } from 'react-icons/ai';
import { BiHistory } from 'react-icons/bi';

// Import utilities and components
import { useRiskForm } from './hooks/useRiskForm';
import { getFormSections } from './components/FormSectionConfig';
import HeatMapGrid from './components/HeatMapGrid';
import RiskCalculationWidget from './components/RiskCalculationWidget';

interface RiskFormProps {
  mode: 'view' | 'edit' | 'add';
  riskId: string | undefined;
}

const RiskForm: React.FC<RiskFormProps> = ({ mode, riskId }) => {
  // Use custom hook for form management
  const { methods, risks, loading, isViewMode, onSubmit } = useRiskForm({ mode, riskId });
  
  // Get form sections configuration
  const formsContent = getFormSections(isViewMode);
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="border-2 border-border-strong rounded-xl shadow-sm p-4 space-y-7"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Impact, Risk & Opportunity (IRO) Assessment</h2>
          <div className="flex gap-2 items-center">
            <Button
              type="button"
              className="flex items-center gap-1 border border-border-strong shadow-sm rounded px-3 py-1.5 text-sm text-text-muted hover:bg-bg-2 transition"
            >
              <BiHistory size={19} />
              View Change History
            </Button>
            <Button
              type="submit"
              disabled={loading || isViewMode}
              className="flex items-center gap-2 bg-primary text-white px-4 py-1.5 rounded text-sm font-medium hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <AiOutlineSave size={19} />
              {loading ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>

        {/* Live Risk Calculation Widget */}
        <RiskCalculationWidget />
        
        {/* Heat Map Grid */}
        <HeatMapGrid risks={risks} />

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

        <RiskSystemRelationships />

        <div>attachments</div>

        <div className="space-y-2">
          <h2 className="flex justify-between text-xl items-center">
            Version History
            <Badge className="bg-success">Current: v1.0</Badge>
          </h2>
          <div className="bg-success/10 p-3 flex justify-between text-sm items-center rounded-xl">
            <span>
              <span className="font-semibold">v1.0 (Current)</span> &mdash; Created by Sarah Johnson
            </span>
            <span>19-Oct-2023</span>
          </div>
        </div>

        <div className="flex gap-3 mt-6 justify-end">
          <Button
            type="button"
            onClick={() => window.history.back()}
            className="px-6 py-2 rounded-md bg-bg-4 text-text-muted cursor-pointer hover:bg-warning/20 transition font-medium"
          >
            Cancel
          </Button>
          <Button
            type="button"
            // onClick={onSaveDraft}
            disabled={loading || isViewMode}
            className="px-6 py-2 rounded-md border-2 border-primary text-primary font-medium transition hover:bg-primary/10 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save as Draft
          </Button>
          <Button
            type="submit"
            disabled={loading || isViewMode}
            className="flex items-center gap-2 px-6 py-2 rounded-md bg-primary text-white font-medium transition hover:bg-primary/70 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <AiOutlineSave size={19} />
            {loading ? 'Submitting...' : 'Submit for Review'}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

export default RiskForm;
