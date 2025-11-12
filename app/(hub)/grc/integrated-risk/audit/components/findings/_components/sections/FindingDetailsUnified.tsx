"use client";
import { memo } from "react";
import { FormProvider } from "react-hook-form";
import RHFDate from "../fields/RHFDate";
import RHFSelect from "../fields/RHFSelect";
import RHFText from "../fields/RHFText";
import RHFTextarea from "../fields/RHFTextarea";
import Section from "./Section";

type Props = { form: any };

const FindingDetailsUnified = memo(function FindingDetailsUnified({ form }: Props) {
  return (
    <FormProvider {...form} >
      <Section title="Finding Details" form={form}>


        <div className="w-full max-w-none space-y-6 ">

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">
            <RHFText
              name="findingId"
              label="Finding ID"
              placeholder="Auto / Enter"
            />
            <RHFText
              name="relatedControlId"
              label="Related Control / Strategy"
              placeholder="Link to Control ID/Strategy"
            />
            <RHFSelect
              name="engagementId"
              label="Engagement"
              options={["Finance Controls 2024", "HR Payroll Review 2024A"]}
            />
          </div>


          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            <RHFTextarea
              name="criteria"
              label="Criteria"
              placeholder="Short, clear title"
              className="min-h-[128px]"
            />
            <RHFTextarea
              name="condition"
              label="Condition (Finding Description)"
              placeholder="What is actually happening (observed condition)?"
              className="min-h-[128px]"
            />
          </div>


          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            <RHFTextarea
              name="cause"
              label="Cause (Root Cause)"
              placeholder="Why did this occur (systemic or process cause)?"
              className="min-h-[128px]"
            />
            <RHFTextarea
              name="consequence"
              label="Consequence (Impact)"
              placeholder="What could happen as a result (risk or impact)?"
              className="min-h-[128px]"
            />
          </div>


          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">
            <RHFSelect
              name="priority"
              label="Priority"
              options={["Low", "Medium", "High", "Critical"]}
            />
            <RHFText name="owner" label="Owner" placeholder="Owner Name" />
            <RHFDate name="dueDate" label="Due Date" />
          </div>
        </div>
      </Section>
    </FormProvider>
  );
});

export default FindingDetailsUnified;
