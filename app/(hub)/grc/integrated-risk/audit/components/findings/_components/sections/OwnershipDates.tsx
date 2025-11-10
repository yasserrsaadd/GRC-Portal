"use client";
import { memo } from "react";
import { FormProvider } from "react-hook-form";
import RHFDate from "../fields/RHFDate";
import RHFSelect from "../fields/RHFSelect";
import RHFText from "../fields/RHFText";
import Section from "./Section";


const OwnershipDates = memo(function OwnershipDates({ form }: any) {
return (
<FormProvider {...form}>
<Section form={{}} title="Ownership & Due Date">
<RHFSelect name="priority" label="Priority" options={["Low", "Medium", "High", "Critical"]} />
<RHFText name="owner" label="Owner" placeholder="Owner Name" />
<RHFDate name="dueDate" label="Due Date" />
</Section>
</FormProvider>
);
});
export default OwnershipDates;